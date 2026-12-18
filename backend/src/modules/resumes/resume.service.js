
import path from "node:path";
import { fileTypeFromBuffer } from "file-type";
import yauzl from "yauzl";

import resumeRepository from "./resume.repository.js";
import fileStorageService from "../../services/fileStorage.service.js";
import ApiError from "../../utils/ApiError.js";

const DOCX_MIME =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const inspectDocx = (buffer) =>
  new Promise((resolve, reject) => {
    yauzl.fromBuffer(
      buffer,
      { lazyEntries: true },
      (error, zipFile) => {
        if (error) return reject(error);

        let hasContentTypes = false;
        let hasWordDocument = false;

        zipFile.on("error", reject);

        zipFile.on("entry", (entry) => {
          if (entry.fileName === "[Content_Types].xml") {
            hasContentTypes = true;
          }

          if (entry.fileName === "word/document.xml") {
            hasWordDocument = true;
          }

          zipFile.readEntry();
        });

        zipFile.on("end", () => {
          resolve(hasContentTypes && hasWordDocument);
        });

        zipFile.readEntry();
      }
    );
  });

const validateResumeFile = async (file) => {
  if (!file?.buffer || !file.size) {
    throw new ApiError(400, "Please select a resume file");
  }

  const extension = path.extname(file.originalname).toLowerCase();

  if (extension === ".pdf") {
    const detected = await fileTypeFromBuffer(file.buffer);

    if (
      detected?.mime !== "application/pdf" ||
      file.mimetype !== "application/pdf"
    ) {
      throw new ApiError(422, "The uploaded file is not a valid PDF");
    }

    return {
      extension: "pdf",
      mimeType: "application/pdf",
    };
  }

  if (extension === ".docx") {
    const hasZipSignature =
      file.buffer.length >= 4 &&
      file.buffer[0] === 0x50 &&
      file.buffer[1] === 0x4b;

    if (!hasZipSignature || file.mimetype !== DOCX_MIME) {
      throw new ApiError(422, "The uploaded file is not a valid DOCX");
    }

    let isValidDocx = false;

    try {
      isValidDocx = await inspectDocx(file.buffer);
    } catch {
      throw new ApiError(422, "The uploaded DOCX file is corrupted");
    }

    if (!isValidDocx) {
      throw new ApiError(422, "The uploaded file is not a valid DOCX document");
    }

    return {
      extension: "docx",
      mimeType: DOCX_MIME,
    };
  }

  throw new ApiError(422, "Only PDF and DOCX files are allowed");
};

const uploadResume = async (userId, file) => {
  const fileDetails = await validateResumeFile(file);

  // Never trust the client-provided path or use it as a storage key.
  const originalName = path
    .basename(file.originalname.replace(/\\/g, "/"))
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .slice(0, 255);

  if (!originalName) {
    throw new ApiError(422, "Invalid filename");
  }

  const storageKey = await fileStorageService.saveFile(
    file.buffer,
    fileDetails.extension
  );

  let resume;

  try {
    resume = await resumeRepository.create({
      user: userId,
      originalName,
      storageKey,
      mimeType: fileDetails.mimeType,
      fileType: fileDetails.extension,
      size: file.size,
      isPrimary: false,
    });

    // If this is the user's first resume, make it primary.
    const existingPrimary =
      await resumeRepository.findPrimaryForUser(userId);

    if (!existingPrimary) {
      resume = await resumeRepository.setPrimaryForUser(
        resume._id,
        userId
      );
    }

    return resume;
  } catch (error) {
    if (resume?._id) {
      await resumeRepository.deleteByIdForUser(resume._id, userId);
    }

    await fileStorageService.deleteFile(storageKey);
    throw error;
  }
};

const getResumes = async (userId, pagination) => {
  const { resumes, total } =
    await resumeRepository.findAllForUser(userId, pagination);

  const totalPages = Math.ceil(total / pagination.limit);

  return {
    resumes,
    pagination: {
      ...pagination,
      total,
      totalPages,
      hasNextPage: pagination.page < totalPages,
      hasPreviousPage: pagination.page > 1,
    },
  };
};

const getResumeById = async (userId, resumeId) => {
  const resume = await resumeRepository.findByIdForUser(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  return resume;
};

const getResumeForDownload = async (userId, resumeId) => {
  const resume = await getResumeById(userId, resumeId);

  return {
    resume,
    filePath: fileStorageService.getFilePath(resume.storageKey),
  };
};

const setPrimaryResume = async (userId, resumeId) => {
  const resume = await getResumeById(userId, resumeId);

  if (resume.isPrimary) {
    return resume;
  }

  // Clear the previous primary resume, then select the new one.
  await resumeRepository.clearPrimaryForUser(userId);

  const updatedResume = await resumeRepository.setPrimaryForUser(
    resumeId,
    userId
  );

  if (!updatedResume) {
    throw new ApiError(404, "Resume not found");
  }

  return updatedResume;
};

const deleteResume = async (userId, resumeId) => {
  const resume = await getResumeById(userId, resumeId);

  const deletedResume = await resumeRepository.deleteByIdForUser(
    resumeId,
    userId
  );

  if (!deletedResume) {
    throw new ApiError(404, "Resume not found");
  }

  // Remove the physical file after deleting its database metadata.
  try {
    await fileStorageService.deleteFile(resume.storageKey);
  } catch (error) {
    // The database record is already deleted. Log this for later cleanup.
    console.error("Resume file cleanup failed:", error.message);
  }

  // If the primary resume was deleted, promote the newest remaining one.
  if (resume.isPrimary) {
    const nextResume = await resumeRepository.findLatestForUser(
      userId,
      resumeId
    );

    if (nextResume) {
      await resumeRepository.clearPrimaryForUser(userId);
      await resumeRepository.setPrimaryForUser(nextResume._id, userId);
    }
  }

  return { id: resumeId };
};

const resumeService = {
  uploadResume,
  getResumes,
  getResumeById,
  getResumeForDownload,
  setPrimaryResume,
  deleteResume,
};

export default resumeService;

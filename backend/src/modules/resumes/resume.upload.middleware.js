import multer from "multer";
import { fileTypeFromBuffer } from "file-type";
import yauzl from "yauzl";

import { env } from "../../config/env.js";
import ApiError from "../../utils/ApiError.js";

const PDF_MIME_TYPE = "application/pdf";
const DOCX_MIME_TYPE =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: env.MAX_RESUME_SIZE_MB * 1024 * 1024,
    files: 1,
  },
}).single("file");

const isValidDocxArchive = (buffer) => {
  return new Promise((resolve, reject) => {
    yauzl.fromBuffer(
      buffer,
      {
        lazyEntries: true,
        validateEntrySizes: true,
        strictFileNames: true,
      },
      (error, zipFile) => {
        if (error) {
          reject(new ApiError(415, "Resume must be a valid DOCX file"));
          return;
        }

        let hasContentTypes = false;
        let hasDocument = false;
        let settled = false;

        const finish = (isValid) => {
          if (settled) return;
          settled = true;
          resolve(isValid);
        };

        zipFile.on("error", () => finish(false));
        zipFile.on("entry", (entry) => {
          if (entry.fileName === "[Content_Types].xml") {
            hasContentTypes = true;
          } else if (entry.fileName === "word/document.xml") {
            hasDocument = true;
          }

          zipFile.readEntry();
        });
        zipFile.on("end", () => {
          finish(hasContentTypes && hasDocument);
        });

        zipFile.readEntry();
      }
    );
  });
};

const validateResumeFile = async (file) => {
  const detectedType = await fileTypeFromBuffer(file.buffer);

  if (detectedType?.mime === PDF_MIME_TYPE) {
    file.mimeType = PDF_MIME_TYPE;
    file.fileType = "pdf";
    return;
  }

  const isZipFile =
    detectedType?.mime === "application/zip" ||
    detectedType?.mime === "application/x-zip-compressed" ||
    detectedType?.ext === "zip" ||
    detectedType?.mime === DOCX_MIME_TYPE;

  if (isZipFile && await isValidDocxArchive(file.buffer)) {
    file.mimeType = DOCX_MIME_TYPE;
    file.fileType = "docx";
    return;
  }

  throw new ApiError(
    415,
    "Unsupported resume format. Upload a PDF or DOCX file"
  );
};

const resumeUploadMiddleware = (req, res, next) => {
  upload(req, res, async (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return next(
          new ApiError(
            413,
            `Resume exceeds the ${env.MAX_RESUME_SIZE_MB} MB size limit`
          )
        );
      }

      return next(new ApiError(400, "Invalid resume upload"));
    }

    if (error) {
      return next(error);
    }

    if (!req.file) {
      return next(new ApiError(400, "Resume file is required"));
    }

    try {
      await validateResumeFile(req.file);
      return next();
    } catch (validationError) {
      return next(validationError);
    }
  });
};

export default resumeUploadMiddleware;

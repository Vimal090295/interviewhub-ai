import { useState } from "react";
import { initialResumes } from "../data/resumeData";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const allowedTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const useResumes = () => {
  const [resumes, setResumes] = useState(initialResumes);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");

  const uploadResume = (file) => {
    setUploadError("");

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    const validExtension = ["pdf", "docx"].includes(extension);
    const validMimeType = allowedTypes.includes(file.type);

    if (!validExtension || !validMimeType) {
      setUploadError("Only PDF and DOCX files are supported.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUploadError("File size must not exceed 5 MB.");
      return;
    }

    if (file.size === 0) {
      setUploadError("The selected file is empty.");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    let progress = 0;

    const interval = setInterval(() => {
      progress += 20;
      setUploadProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);

        const newResume = {
          id: `RES-${Date.now()}`,
          name: file.name,
          fileType: extension.toUpperCase(),
          fileSize: file.size,
          uploadedAt: new Date().toISOString().slice(0, 10),
          status: "Pending",
          isPrimary: false,
          analysis: null,
        };

        setResumes((previous) => [newResume, ...previous]);
        setUploading(false);
      }
    }, 200);
  };

  const deleteResume = (id) => {
    setResumes((previous) =>
      previous.filter((resume) => resume.id !== id)
    );
  };

  const setPrimaryResume = (id) => {
    setResumes((previous) =>
      previous.map((resume) => ({
        ...resume,
        isPrimary: resume.id === id,
      }))
    );
  };

  const analyzeResume = (id) => {
    setResumes((previous) =>
      previous.map((resume) =>
        resume.id === id
          ? {
              ...resume,
              status: "Analyzed",
              analysis: resume.analysis || {
                score: 82,
                experience: "Not extracted",
                skills: ["JavaScript", "React", "Node.js"],
                strengths: [
                  "Relevant technical skills",
                  "Full-stack development experience",
                ],
                improvements: [
                  "Add measurable project outcomes",
                  "Improve summary with target role keywords",
                ],
              },
            }
          : resume
      )
    );
  };

  return {
    resumes,
    uploading,
    uploadProgress,
    uploadError,
    setUploadError,
    uploadResume,
    deleteResume,
    setPrimaryResume,
    analyzeResume,
  };
};
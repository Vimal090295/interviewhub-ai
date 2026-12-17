import { X, FileText } from "lucide-react";
import ResumeAnalysis from "./ResumeAnalysis";

const ResumePreview = ({ resume, onClose }) => {
  if (!resume) return null;

  return (
    <div className="application-modal-backdrop">
      <div className="resume-preview-modal">
        <div className="resume-preview-header">
          <div>
            <h2>{resume.name}</h2>
            <p>
              {resume.fileType} · {(resume.fileSize / 1024).toFixed(0)} KB
            </p>
          </div>

          <button type="button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="resume-preview-content">
          <div className="resume-document-placeholder">
            <FileText size={52} />
            <h3>Resume document preview</h3>
            <p>
              Actual PDF/DOCX preview will be implemented after backend
              file storage is connected.
            </p>
          </div>

          <ResumeAnalysis analysis={resume.analysis} />
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
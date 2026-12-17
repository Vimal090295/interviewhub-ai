import {
  FileText,
  Eye,
  Trash2,
  Star,
  Sparkles,
} from "lucide-react";

const formatFileSize = (bytes) => {
  return `${(bytes / 1024).toFixed(0)} KB`;
};

const ResumeCard = ({
  resume,
  onView,
  onDelete,
  onSetPrimary,
  onAnalyze,
}) => {
  return (
    <div className="resume-card">
      <div className="resume-card-top">
        <div className="resume-file-icon">
          <FileText size={26} />
        </div>

        {resume.isPrimary && (
          <span className="primary-resume-badge">
            <Star size={13} fill="currentColor" />
            Primary
          </span>
        )}
      </div>

      <h3 title={resume.name}>{resume.name}</h3>

      <div className="resume-file-meta">
        <span>{resume.fileType}</span>
        <span>{formatFileSize(resume.fileSize)}</span>
        <span>
          {new Date(
            `${resume.uploadedAt}T00:00:00`
          ).toLocaleDateString("en-IN")}
        </span>
      </div>

      <div className="resume-card-status">
        <span
          className={`resume-status status-${resume.status.toLowerCase()}`}
        >
          {resume.status}
        </span>

        {resume.analysis && (
          <strong className="resume-score">
            {resume.analysis.score}/100
          </strong>
        )}
      </div>

      <div className="resume-card-actions">
        <button
          type="button"
          title="View resume"
          onClick={() => onView(resume)}
        >
          <Eye size={17} />
          View
        </button>

        <button
          type="button"
          title="Delete resume"
          onClick={() => onDelete(resume)}
        >
          <Trash2 size={17} />
        </button>
      </div>

      <div className="resume-card-secondary-actions">
        {!resume.isPrimary && (
          <button
            type="button"
            onClick={() => onSetPrimary(resume.id)}
          >
            Set as primary
          </button>
        )}

        <button
          type="button"
          onClick={() => onAnalyze(resume.id)}
        >
          <Sparkles size={15} />
          {resume.analysis ? "Re-analyze" : "Analyze"}
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;
import { useRef, useState } from "react";
import { CloudUpload, FileText, X } from "lucide-react";

const ResumeUpload = ({
  onUpload,
  uploading,
  progress,
  error,
}) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (file) onUpload(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  return (
    <div
      className={`resume-upload ${dragging ? "dragging" : ""}`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        hidden
        onChange={(event) => {
          handleFile(event.target.files[0]);
          event.target.value = "";
        }}
      />

      <div className="resume-upload-icon">
        <CloudUpload size={30} />
      </div>

      <h3>Upload your resume</h3>

      <p>
        Drag and drop your resume here, or browse files.
      </p>

      <button
        type="button"
        className="primary-button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        <FileText size={17} />
        Choose File
      </button>

      <span className="resume-upload-hint">
        PDF or DOCX · Maximum 5 MB
      </span>

      {uploading && (
        <div className="resume-progress">
          <div className="resume-progress-label">
            <span>Uploading resume...</span>
            <strong>{progress}%</strong>
          </div>

          <div className="resume-progress-track">
            <div
              className="resume-progress-value"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {error && (
        <div className="resume-upload-error">
          <X size={16} />
          {error}
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
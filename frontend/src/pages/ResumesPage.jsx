import { useState } from "react";
import { FileText, Sparkles, Star } from "lucide-react";

import PageHeader from "../components/common/PageHeader";

import { useResumes } from "../features/resumes/hooks/useResumes";

import ResumeUpload from "../features/resumes/components/ResumeUpload";
import ResumeList from "../features/resumes/components/ResumeList";
import ResumePreview from "../features/resumes/components/ResumePreview";
import DeleteResumeConfirmation from "../features/resumes/components/DeleteResumeConfirmation";

const ResumesPage = () => {
  const {
    resumes,
    uploading,
    uploadProgress,
    uploadError,
    setUploadError,
    uploadResume,
    deleteResume,
    setPrimaryResume,
    analyzeResume,
  } = useResumes();

  const [selectedResume, setSelectedResume] = useState(null);
  const [deletingResume, setDeletingResume] = useState(null);

  const primaryResume = resumes.find((resume) => resume.isPrimary);

  const analyzedCount = resumes.filter(
    (resume) => resume.status === "Analyzed"
  ).length;

  const handleDelete = () => {
    deleteResume(deletingResume.id);

    if (selectedResume?.id === deletingResume.id) {
      setSelectedResume(null);
    }

    setDeletingResume(null);
  };

  const handleUpload = (file) => {
    setUploadError("");
    uploadResume(file);
  };

  return (
    <>
      <PageHeader
        title="Resume Management"
        description="Upload, organize and analyze your professional resumes."
      />

      <div className="resume-summary">
        <div>
          <FileText size={21} />
          <span>Total Resumes</span>
          <strong>{resumes.length}</strong>
        </div>

        <div>
          <Sparkles size={21} />
          <span>Analyzed</span>
          <strong>{analyzedCount}</strong>
        </div>

        <div>
          <Star size={21} />
          <span>Primary Resume</span>
          <strong className="resume-primary-name">
            {primaryResume ? primaryResume.name : "Not selected"}
          </strong>
        </div>
      </div>

      <ResumeUpload
        onUpload={handleUpload}
        uploading={uploading}
        progress={uploadProgress}
        error={uploadError}
      />

      <div className="resume-list-heading">
        <div>
          <h3>My Resumes</h3>
          <p>Manage your uploaded resume documents.</p>
        </div>

        <span>{resumes.length} documents</span>
      </div>

      <ResumeList
        resumes={resumes}
        onView={setSelectedResume}
        onDelete={setDeletingResume}
        onSetPrimary={setPrimaryResume}
        onAnalyze={analyzeResume}
      />

      {selectedResume && (
        <ResumePreview
          resume={selectedResume}
          onClose={() => setSelectedResume(null)}
        />
      )}

      {deletingResume && (
        <DeleteResumeConfirmation
          resume={deletingResume}
          onConfirm={handleDelete}
          onCancel={() => setDeletingResume(null)}
        />
      )}
    </>
  );
};

export default ResumesPage;
import ResumeCard from "./ResumeCard";

const ResumeList = ({
  resumes,
  onView,
  onDelete,
  onSetPrimary,
  onAnalyze,
}) => {
  if (resumes.length === 0) {
    return (
      <div className="resume-empty">
        <h3>No resumes uploaded yet</h3>
        <p>Upload your first resume to get started.</p>
      </div>
    );
  }

  return (
    <div className="resume-grid">
      {resumes.map((resume) => (
        <ResumeCard
          key={resume.id}
          resume={resume}
          onView={onView}
          onDelete={onDelete}
          onSetPrimary={onSetPrimary}
          onAnalyze={onAnalyze}
        />
      ))}
    </div>
  );
};

export default ResumeList;
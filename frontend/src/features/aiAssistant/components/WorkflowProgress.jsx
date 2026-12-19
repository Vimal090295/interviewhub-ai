const stepLabels = {
  resume_analysis: "Resume Analysis",
  job_matching: "Job Matching",
  interview_question_generation:
    "Interview Question Generation",
  study_plan_generation: "Study Plan Generation",
};

const getStatusLabel = (status) => {
  const labels = {
    pending: "Waiting",
    running: "In progress",
    completed: "Completed",
    failed: "Failed",
    skipped: "Skipped",
  };

  return labels[status] || status;
};

export default function WorkflowProgress({ workflow }) {
  if (!workflow) {
    return null;
  }

  const steps = workflow.steps || [];
  const progress =
    workflow.progress ??
    (steps.length
      ? Math.round(
          (steps.filter((step) => step.status === "completed").length /
            steps.length) *
            100
        )
      : 0);

  return (
    <section className="workflow-progress">
      <div className="workflow-progress__header">
        <h3>Career Intelligence Workflow</h3>

        <span>{progress}%</span>
      </div>

      <div
        className="workflow-progress__track"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Workflow progress"
      >
        <div
          className="workflow-progress__fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <div className="workflow-progress__steps">
        {steps.map((step) => (
          <div
            key={step.key}
            className="workflow-progress__step"
          >
            <div>
              <strong>
                {stepLabels[step.key] || step.key}
              </strong>

              <span>
                {getStatusLabel(step.status)}
              </span>
            </div>
            {step.summary && <p>{step.summary}</p>}
            {step.errorCode && (
              <small role="alert">Error: {step.errorCode}</small>
            )}
          </div>
        ))}
      </div>

      <p className="workflow-progress__status">
        Overall status: {getStatusLabel(workflow.status)}
      </p>
    </section>
  );
}
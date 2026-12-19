import { useState } from "react";

import PageHeader from "../components/common/PageHeader";
import {
  useCreateCareerWorkflowMutation,
  useGetCareerWorkflowQuery,
  useRetryCareerWorkflowMutation,
} from "../features/careerWorkflows/careerWorkflowApi";
import {
  useGetResumesQuery,
  useUploadResumeMutation,
} from "../features/resumes/resumeApi";

const stepLabels = {
  resume_analysis: "Resume analysis",
  job_matching: "Job matching",
  interview_question_generation: "Interview questions",
  study_plan_generation: "Study plan",
};

const formatStatus = (status = "") =>
  status.replaceAll("_", " ");

const CareerWorkflowPage = () => {
  const [workflowId, setWorkflowId] = useState("");
  const [form, setForm] = useState({
    resumeId: "",
    targetRole: "",
    jobDescription: "",
  });

  const {
    data: resumes = [],
    isLoading: resumesLoading,
    isError: resumesError,
  } = useGetResumesQuery();

  const [createWorkflow, createState] =
    useCreateCareerWorkflowMutation();
  const [retryWorkflow, retryState] =
    useRetryCareerWorkflowMutation();
  const [uploadResume, uploadState] =
    useUploadResumeMutation();
  const [resumeFile, setResumeFile] = useState(null);

  const workflowQuery = useGetCareerWorkflowQuery(workflowId, {
    pollingInterval: 3000,
    skip: !workflowId,
  });

  const workflow = workflowQuery.data;
  const steps = workflow?.steps || [];
  const completedSteps = steps.filter(
    (step) => step.status === "completed"
  ).length;
  const progress = steps.length
    ? Math.round((completedSteps / steps.length) * 100)
    : 0;
  const canRetry = [
    "failed",
    "partially_completed",
  ].includes(workflow?.status);

  const handleCreate = async (event) => {
    event.preventDefault();

    try {
      const result = await createWorkflow(form).unwrap();
      setWorkflowId(result.workflowId);
    } catch {
      // RTK Query exposes the error through createState.error.
    }
  };

  const handleRetry = async () => {
    if (!workflowId) return;

    try {
      await retryWorkflow(workflowId).unwrap();
    } catch {
      // RTK Query exposes the error through retryState.error.
    }
  };

  const handleUploadResume = async (event) => {
    event.preventDefault();

    if (!resumeFile) return;

    try {
      const resume = await uploadResume(resumeFile).unwrap();
      setForm((current) => ({
        ...current,
        resumeId: resume._id,
      }));
      setResumeFile(null);
    } catch {
      // RTK Query exposes the error through uploadState.error.
    }
  };

  return (
    <div className="study-plans-page">
      <PageHeader
        title="Career Workflow"
        description="Track resume analysis, job matching, interview questions, and your study plan as they are generated."
      />

      <section className="study-plan-panel">
        <h2>Start a workflow</h2>

        {resumesLoading ? (
          <p>Loading your resumes...</p>
        ) : resumesError ? (
          <p role="alert">
            Unable to load your resumes. Refresh and try again.
          </p>
        ) : resumes.length === 0 ? (
          <form onSubmit={handleUploadResume}>
            <p>Upload a PDF or DOCX resume before starting.</p>
            <label>
              Resume file
              <input
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(event) =>
                  setResumeFile(event.target.files?.[0] || null)
                }
                required
              />
            </label>
            <button
              className="primary-button"
              type="submit"
              disabled={!resumeFile || uploadState.isLoading}
            >
              {uploadState.isLoading
                ? "Uploading resume..."
                : "Upload resume"}
            </button>
            {uploadState.isError && (
              <p role="alert">
                Could not upload the resume. Use a valid PDF or DOCX file
                and try again.
              </p>
            )}
          </form>
        ) : (
          <form onSubmit={handleCreate}>
            <label>
              Resume
              <select
                value={form.resumeId}
                onChange={(event) =>
                  setForm({
                    ...form,
                    resumeId: event.target.value,
                  })
                }
                required
              >
                <option value="">Select a resume</option>
                {resumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    {resume.originalName}
                    {resume.isPrimary ? " (Primary)" : ""}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Target role
              <input
                value={form.targetRole}
                onChange={(event) =>
                  setForm({
                    ...form,
                    targetRole: event.target.value,
                  })
                }
                minLength={2}
                maxLength={200}
                required
              />
            </label>

            <label>
              Job description
              <textarea
                value={form.jobDescription}
                onChange={(event) =>
                  setForm({
                    ...form,
                    jobDescription: event.target.value,
                  })
                }
                minLength={100}
                maxLength={20000}
                required
              />
            </label>

            <button
              className="primary-button"
              type="submit"
              disabled={createState.isLoading}
            >
              {createState.isLoading
                ? "Queuing workflow..."
                : "Start workflow"}
            </button>

            {createState.isError && (
              <p role="alert">
                Could not start the workflow. Please try again.
              </p>
            )}
          </form>
        )}
      </section>

      {workflowId && (
        <section className="study-plan-panel">
          {workflowQuery.isLoading ? (
            <p>Loading workflow status...</p>
          ) : workflowQuery.isError ? (
            <div role="alert">
              <p>Unable to load workflow status.</p>
              <button
                type="button"
                onClick={workflowQuery.refetch}
              >
                Try again
              </button>
            </div>
          ) : workflow ? (
            <>
              <div className="career-workflow-status-heading">
                <div>
                  <h2>Workflow progress</h2>
                  <p>
                    Status:{" "}
                    <strong>{formatStatus(workflow.status)}</strong>
                  </p>
                </div>

                <span>{progress}%</span>
              </div>

              <div
                className="career-workflow-progress"
                role="progressbar"
                aria-label="Workflow progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <div style={{ width: `${progress}%` }} />
              </div>

              <ol className="career-workflow-steps">
                {steps.map((step) => (
                  <li
                    className={`career-workflow-step status-${step.status}`}
                    key={step.key}
                  >
                    <div>
                      <strong>
                        {stepLabels[step.key] || formatStatus(step.key)}
                      </strong>
                      <span>{formatStatus(step.status)}</span>
                    </div>
                    {step.summary && <p>{step.summary}</p>}
                    {step.errorCode && (
                      <small role="alert">
                        Error: {step.errorCode}
                      </small>
                    )}
                  </li>
                ))}
              </ol>

              {canRetry && (
                <div>
                  <button
                    className="primary-button"
                    type="button"
                    onClick={handleRetry}
                    disabled={retryState.isLoading}
                  >
                    {retryState.isLoading
                      ? "Queueing retry..."
                      : "Retry workflow"}
                  </button>
                  {retryState.isError && (
                    <p role="alert">
                      Could not queue the retry. Please try again.
                    </p>
                  )}
                </div>
              )}
            </>
          ) : null}
        </section>
      )}
    </div>
  );
};

export default CareerWorkflowPage;

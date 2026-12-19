import { useCallback, useState } from "react";
import { useSelector } from "react-redux";

import PageHeader from "../components/common/PageHeader";
import WorkflowProgress from "../features/aiAssistant/components/WorkflowProgress";
import { useWorkflowSocket } from
  "../features/aiAssistant/hooks/useWorkflowSocket";
import {
  useCreateCareerWorkflowMutation,
  useGetCareerWorkflowQuery,
  useRetryCareerWorkflowMutation,
} from "../features/careerWorkflows/careerWorkflowApi";
import {
  useGetResumesQuery,
  useUploadResumeMutation,
} from "../features/resumes/resumeApi";

const CareerWorkflowPage = () => {
  const token = useSelector((state) => state.auth.token);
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
    skip: !workflowId,
  });

  const workflow = workflowQuery.data;
  const { refetch: refetchWorkflow } = workflowQuery;
  const canRetry = [
    "failed",
    "partially_completed",
  ].includes(workflow?.status);

  const handleSocketUpdate = useCallback(() => {
    refetchWorkflow();
  }, [refetchWorkflow]);

  useWorkflowSocket({
    token,
    workflowId,
    onUpdate: handleSocketUpdate,
  });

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
              <WorkflowProgress workflow={workflow} />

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

import { useState } from "react";

import {
  useGenerateStudyPlanMutation,
  useGetStudyPlansQuery,
  useGetStudyPlanQuery,
  useUpdateStudyTaskMutation,
  useUpdateStudyPlanStatusMutation,
} from "../features/studyPlans/studyPlanApi";

export default function StudyPlansPage() {
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [form, setForm] = useState({
    targetRole: "Senior Full Stack Developer",
    goal: "Prepare for senior full stack developer interviews.",
    durationDays: 14,
    dailyStudyMinutes: 90,
    includeWeekends: true,
    focusTopics: "JavaScript, React, Node.js, System Design, AI Engineering",
    period: "90d",
  });

  const {
    data: plans = [],
    isLoading: plansLoading,
    isError: plansError,
  } = useGetStudyPlansQuery();

  const {
    data: selectedPlan,
    isLoading: detailLoading,
    isError: detailError,
  } = useGetStudyPlanQuery(selectedPlanId, {
    skip: !selectedPlanId,
  });

  const [generatePlan, generateState] =
    useGenerateStudyPlanMutation();

  const [updateTask, updateState] =
    useUpdateStudyTaskMutation();

  const [updateStatus, statusState] =
    useUpdateStudyPlanStatusMutation();

  const handleGenerate = async (event) => {
    event.preventDefault();

    try {
      const plan = await generatePlan({
        ...form,
        durationDays: Number(form.durationDays),
        dailyStudyMinutes: Number(form.dailyStudyMinutes),
        focusTopics: form.focusTopics
          .split(",")
          .map((topic) => topic.trim())
          .filter(Boolean),
      }).unwrap();

      setSelectedPlanId(plan._id);
    } catch {
      // RTK Query exposes the error through generateState.error.
    }
  };

  const handleTaskUpdate = async (task, planId) => {
    const nextStatus =
      task.status === "completed" ? "not_started" : "completed";

    try {
      await updateTask({
        planId,
        taskId: task._id,
        status: nextStatus,
      }).unwrap();
    } catch {
      // RTK Query exposes the error through updateState.error.
    }
  };

  const handlePlanStatus = async () => {
    if (!selectedPlan) return;

    const nextStatus =
      selectedPlan.status === "paused" ? "active" : "paused";

    try {
      await updateStatus({
        planId: selectedPlan._id,
        status: nextStatus,
      }).unwrap();
    } catch {
      // RTK Query exposes the error through statusState.error.
    }
  };

  if (plansLoading) {
    return <div className="study-plans-page">Loading study plans...</div>;
  }

  if (plansError) {
    return (
      <div className="study-plans-page">
        Unable to load your study plans. Please refresh and try again.
      </div>
    );
  }

  return (
    <div className="study-plans-page">
      <header className="study-plans-header">
        <div>
          <h1>AI Personalized Study Plans</h1>
          <p>
            Turn your interview performance into a practical learning
            schedule.
          </p>
        </div>
      </header>

      <section className="study-plan-panel">
        <h2>Generate a new plan</h2>

        <form onSubmit={handleGenerate}>
          <label>
            Target role
            <input
              value={form.targetRole}
              onChange={(event) =>
                setForm({ ...form, targetRole: event.target.value })
              }
              required
            />
          </label>

          <label>
            Preparation goal
            <textarea
              value={form.goal}
              onChange={(event) =>
                setForm({ ...form, goal: event.target.value })
              }
              required
            />
          </label>

          <div className="study-plan-form-grid">
            <label>
              Duration
              <select
                value={form.durationDays}
                onChange={(event) =>
                  setForm({ ...form, durationDays: event.target.value })
                }
              >
                <option value={7}>7 days</option>
                <option value={14}>14 days</option>
                <option value={21}>21 days</option>
                <option value={30}>30 days</option>
              </select>
            </label>

            <label>
              Daily study time
              <select
                value={form.dailyStudyMinutes}
                onChange={(event) =>
                  setForm({
                    ...form,
                    dailyStudyMinutes: event.target.value,
                  })
                }
              >
                <option value={30}>30 minutes</option>
                <option value={60}>1 hour</option>
                <option value={90}>1.5 hours</option>
                <option value={120}>2 hours</option>
                <option value={180}>3 hours</option>
              </select>
            </label>

            <label>
              Analytics period
              <select
                value={form.period}
                onChange={(event) =>
                  setForm({ ...form, period: event.target.value })
                }
              >
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="all">All time</option>
              </select>
            </label>
          </div>

          <label>
            Focus topics (comma separated)
            <input
              value={form.focusTopics}
              onChange={(event) =>
                setForm({ ...form, focusTopics: event.target.value })
              }
            />
          </label>

          <label className="study-plan-checkbox">
            <input
              type="checkbox"
              checked={form.includeWeekends}
              onChange={(event) =>
                setForm({
                  ...form,
                  includeWeekends: event.target.checked,
                })
              }
            />
            Include weekends
          </label>

          <button type="submit" disabled={generateState.isLoading}>
            {generateState.isLoading
              ? "Generating your plan..."
              : "Generate personalized plan"}
          </button>

          {generateState.isError && (
            <p role="alert">
              Could not generate your plan. Please try again.
            </p>
          )}
        </form>
      </section>

      <section className="study-plan-panel">
        <h2>Your study plans</h2>

        {plans?.length === 0 ? (
          <p>You haven't generated a study plan yet.</p>
        ) : (
          <div className="study-plan-list">
            {plans.map((plan) => (
              <button
                type="button"
                key={plan._id}
                className={
                  selectedPlanId === plan._id
                    ? "study-plan-list-item selected"
                    : "study-plan-list-item"
                }
                onClick={() => setSelectedPlanId(plan._id)}
              >
                <strong>{plan.title}</strong>
                <span>{plan.targetRole}</span>
                <small>
                  {plan.durationDays} study days · {plan.status}
                </small>
              </button>
            ))}
          </div>
        )}
      </section>

      {selectedPlanId && (
        <section className="study-plan-panel">
          {detailLoading ? (
            <p>Loading plan details...</p>
          ) : detailError || !selectedPlan ? (
            <p>Unable to load the selected plan.</p>
          ) : (
            <>
              <div className="study-plan-detail-header">
                <div>
                  <h2>{selectedPlan.title}</h2>
                  <p>{selectedPlan.goal}</p>
                </div>

                {selectedPlan.status !== "completed" && (
                  <button
                    type="button"
                    onClick={handlePlanStatus}
                    disabled={statusState.isLoading}
                  >
                    {selectedPlan.status === "paused"
                      ? "Resume plan"
                      : "Pause plan"}
                  </button>
                )}
              </div>

              {selectedPlan.days.map((day) => (
                <div className="study-day" key={day._id}>
                  <h3>
                    Day {day.dayNumber}: {day.title}
                  </h3>
                  <p>{day.objective}</p>

                  {day.tasks.map((task) => (
                    <label className="study-task" key={task._id}>
                      <input
                        type="checkbox"
                        checked={task.status === "completed"}
                        disabled={
                          selectedPlan.status !== "active" ||
                          updateState.isLoading
                        }
                        onChange={() =>
                          handleTaskUpdate(task, selectedPlan._id)
                        }
                      />

                      <div>
                        <strong>{task.title}</strong>
                        <p>{task.description}</p>
                        <small>
                          {task.taskType.replaceAll("_", " ")} ·{" "}
                          {task.estimatedMinutes} minutes
                        </small>
                      </div>
                    </label>
                  ))}
                </div>
              ))}
            </>
          )}
        </section>
      )}
    </div>
  );
}

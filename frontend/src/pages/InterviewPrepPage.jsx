import { useState } from "react";
import { Plus } from "lucide-react";

import PageHeader from "../components/common/PageHeader";

import { useInterviewPrep } from "../features/interviewPrep/hooks/useInterviewPrep";

import InterviewStats from "../features/interviewPrep/components/InterviewStats";
import UpcomingInterviewList from "../features/interviewPrep/components/UpcomingInterviewList";
import InterviewScheduleForm from "../features/interviewPrep/components/InterviewScheduleForm";
import QuestionFilters from "../features/interviewPrep/components/QuestionFilters";
import QuestionList from "../features/interviewPrep/components/QuestionList";
import QuestionPractice from "../features/interviewPrep/components/QuestionPractice";
import StudyProgress from "../features/interviewPrep/components/StudyProgress";

const InterviewPrepPage = () => {
  const {
    interviews,
    questions,
    filteredQuestions,
    categoryFilter,
    setCategoryFilter,
    difficultyFilter,
    setDifficultyFilter,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    updateQuestionStatus,
    addInterview,
    deleteInterview,
    progress,
  } = useInterviewPrep();

  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [deletingInterview, setDeletingInterview] = useState(null);

  const handleDeleteInterview = () => {
    deleteInterview(deletingInterview.id);
    setDeletingInterview(null);
  };

  return (
    <>
      <PageHeader
        title="Interview Preparation"
        description="Prepare for interviews, practice questions and track your learning progress."
      >
        <button
          className="primary-button"
          onClick={() => setShowScheduleForm(true)}
        >
          <Plus size={18} />
          Schedule Interview
        </button>
      </PageHeader>

      <InterviewStats
        interviews={interviews}
        progress={progress}
      />

      <div className="interview-dashboard-grid">
        <section className="interview-panel">
          <div className="interview-panel-heading">
            <div>
              <h3>Upcoming Interviews</h3>
              <p>Stay prepared for your next opportunity.</p>
            </div>
          </div>

          <UpcomingInterviewList
            interviews={interviews}
            onDelete={setDeletingInterview}
          />
        </section>

        <StudyProgress progress={progress} />
      </div>

      <section className="question-bank-section">
        <div className="interview-panel-heading">
          <div>
            <h3>Interview Question Bank</h3>
            <p>
              {filteredQuestions.length} of {questions.length} questions
            </p>
          </div>
        </div>

        <QuestionFilters
          search={search}
          onSearchChange={setSearch}
          category={categoryFilter}
          onCategoryChange={setCategoryFilter}
          difficulty={difficultyFilter}
          onDifficultyChange={setDifficultyFilter}
          status={statusFilter}
          onStatusChange={setStatusFilter}
        />

        <QuestionList
          questions={filteredQuestions}
          onSelect={setSelectedQuestion}
        />
      </section>

      {showScheduleForm && (
        <InterviewScheduleForm
          onSubmit={addInterview}
          onClose={() => setShowScheduleForm(false)}
        />
      )}

      {selectedQuestion && (
        <QuestionPractice
          key={selectedQuestion.id}
          question={selectedQuestion}
          onClose={() => setSelectedQuestion(null)}
          onStatusChange={updateQuestionStatus}
        />
      )}

      {deletingInterview && (
        <div className="application-modal-backdrop">
          <div className="delete-confirmation">
            <h2>Delete interview?</h2>

            <p>
              Remove the scheduled interview with{" "}
              <strong>{deletingInterview.company}</strong>?
            </p>

            <div className="application-form-actions">
              <button
                className="secondary-button"
                onClick={() => setDeletingInterview(null)}
              >
                Cancel
              </button>

              <button
                className="danger-button"
                onClick={handleDeleteInterview}
              >
                Delete Interview
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InterviewPrepPage;
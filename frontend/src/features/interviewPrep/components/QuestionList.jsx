import { ChevronRight, CircleCheck } from "lucide-react";

const QuestionList = ({ questions, onSelect }) => {
  if (questions.length === 0) {
    return (
      <div className="interview-empty">
        <h3>No questions found</h3>
        <p>Try changing your filters or search term.</p>
      </div>
    );
  }

  return (
    <div className="question-list">
      {questions.map((question) => (
        <button
          type="button"
          className="question-list-item"
          key={question.id}
          onClick={() => onSelect(question)}
        >
          <div className="question-list-content">
            <div className="question-tags">
              <span>{question.category}</span>
              <span className={`difficulty-${question.difficulty.toLowerCase()}`}>
                {question.difficulty}
              </span>
              <span>{question.status}</span>
            </div>

            <h4>{question.question}</h4>
            <p>{question.topic}</p>
          </div>

          <div className="question-list-icon">
            {question.status === "Mastered" ? (
              <CircleCheck size={20} />
            ) : (
              <ChevronRight size={20} />
            )}
          </div>
        </button>
      ))}
    </div>
  );
};

export default QuestionList;
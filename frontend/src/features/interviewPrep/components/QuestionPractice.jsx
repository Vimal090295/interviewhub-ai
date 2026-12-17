import { useState } from "react";
import { ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";

const QuestionPractice = ({
  question,
  onClose,
  onStatusChange,
}) => {
  const [showAnswer, setShowAnswer] = useState(false);

  if (!question) return null;

  const handleStatusChange = (status) => {
    onStatusChange(question.id, status);
    onClose();
  };

  return (
    <div className="application-modal-backdrop">
      <div className="practice-modal">
        <div className="practice-header">
          <button type="button" onClick={onClose}>
            <ArrowLeft size={18} />
            Back to questions
          </button>

          <div className="question-tags">
            <span>{question.category}</span>
            <span>{question.difficulty}</span>
          </div>
        </div>

        <div className="practice-content">
          <span className="practice-topic">{question.topic}</span>

          <h2>{question.question}</h2>

          {!showAnswer ? (
            <div className="answer-hidden">
              <p>Try answering this question yourself first.</p>

              <button
                className="primary-button"
                onClick={() => setShowAnswer(true)}
              >
                Reveal Answer
              </button>
            </div>
          ) : (
            <div className="practice-answer">
              <h3>Suggested Answer</h3>
              <p>{question.answer}</p>
            </div>
          )}
        </div>

        <div className="practice-actions">
          <button
            className="secondary-button"
            onClick={() => handleStatusChange("Needs Revision")}
          >
            <RotateCcw size={16} />
            Needs Revision
          </button>

          <button
            className="primary-button"
            onClick={() => handleStatusChange("Mastered")}
            disabled={!showAnswer}
          >
            <CheckCircle2 size={16} />
            Mark as Mastered
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionPractice;
import { CheckCircle2, TrendingUp, AlertCircle } from "lucide-react";

const ResumeAnalysis = ({ analysis }) => {
  if (!analysis) {
    return (
      <div className="resume-analysis-empty">
        <AlertCircle size={24} />
        <h3>Analysis not available</h3>
        <p>Run resume analysis to see your results.</p>
      </div>
    );
  }

  return (
    <div className="resume-analysis">
      <div className="analysis-score">
        <div>
          <span>Resume Score</span>
          <strong>{analysis.score}/100</strong>
        </div>

        <div className="analysis-score-track">
          <div
            className="analysis-score-value"
            style={{ width: `${analysis.score}%` }}
          />
        </div>

        <p>
          Illustrative score for the demo. A real score will be generated
          from resume content and evaluation criteria.
        </p>
      </div>

      <div className="analysis-section">
        <h4>
          <TrendingUp size={17} />
          Experience
        </h4>
        <p>{analysis.experience}</p>
      </div>

      <div className="analysis-section">
        <h4>Extracted Skills</h4>

        <div className="resume-skills">
          {analysis.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>

      <div className="analysis-section">
        <h4>
          <CheckCircle2 size={17} />
          Strengths
        </h4>

        <ul>
          {analysis.strengths.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="analysis-section">
        <h4>
          <AlertCircle size={17} />
          Improvement Suggestions
        </h4>

        <ul>
          {analysis.improvements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ResumeAnalysis;
import { Search } from "lucide-react";

const QuestionFilters = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  difficulty,
  onDifficultyChange,
  status,
  onStatusChange,
}) => {
  return (
    <div className="question-filters">
      <div className="question-search">
        <Search size={18} />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search interview questions..."
        />
      </div>

      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="JavaScript">JavaScript</option>
        <option value="React">React</option>
        <option value="Node.js">Node.js</option>
        <option value="TypeScript">TypeScript</option>
        <option value="System Design">System Design</option>
      </select>

      <select
        value={difficulty}
        onChange={(event) => onDifficultyChange(event.target.value)}
      >
        <option value="All">All Difficulties</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      <select
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        <option value="All">All Progress</option>
        <option value="Not Started">Not Started</option>
        <option value="Needs Revision">Needs Revision</option>
        <option value="Mastered">Mastered</option>
      </select>
    </div>
  );
};

export default QuestionFilters;
import { useMemo, useState } from "react";
import {
  initialInterviews,
  initialQuestions,
} from "../data/interviewData";

export const useInterviewPrep = () => {
  const [interviews, setInterviews] = useState(initialInterviews);
  const [questions, setQuestions] = useState(initialQuestions);

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        question.question.toLowerCase().includes(searchText) ||
        question.topic.toLowerCase().includes(searchText);

      const matchesCategory =
        categoryFilter === "All" ||
        question.category === categoryFilter;

      const matchesDifficulty =
        difficultyFilter === "All" ||
        question.difficulty === difficultyFilter;

      const matchesStatus =
        statusFilter === "All" ||
        question.status === statusFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDifficulty &&
        matchesStatus
      );
    });
  }, [
    questions,
    search,
    categoryFilter,
    difficultyFilter,
    statusFilter,
  ]);

  const updateQuestionStatus = (id, status) => {
    setQuestions((previous) =>
      previous.map((question) =>
        question.id === id
          ? { ...question, status }
          : question
      )
    );
  };

  const addInterview = (formData) => {
    const newInterview = {
      ...formData,
      id: `INT-${Date.now()}`,
      status: "Scheduled",
    };

    setInterviews((previous) =>
      [...previous, newInterview].sort(
        (a, b) =>
          new Date(`${a.date}T${a.time}`) -
          new Date(`${b.date}T${b.time}`)
      )
    );
  };

  const deleteInterview = (id) => {
    setInterviews((previous) =>
      previous.filter((interview) => interview.id !== id)
    );
  };

  const progress = useMemo(() => {
    const total = questions.length;

    return {
      total,
      mastered: questions.filter(
        (item) => item.status === "Mastered"
      ).length,
      revision: questions.filter(
        (item) => item.status === "Needs Revision"
      ).length,
      notStarted: questions.filter(
        (item) => item.status === "Not Started"
      ).length,
      percentage: total
        ? Math.round(
            (questions.filter(
              (item) => item.status === "Mastered"
            ).length /
              total) *
              100
          )
        : 0,
    };
  }, [questions]);

  return {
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
  };
};
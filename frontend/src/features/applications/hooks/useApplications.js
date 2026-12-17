import { useMemo, useState } from "react";
import { initialApplications } from "../data/applicationData";

export const useApplications = () => {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        application.company.toLowerCase().includes(searchText) ||
        application.role.toLowerCase().includes(searchText) ||
        application.location.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  const addApplication = (formData) => {
    const newApplication = {
      ...formData,
      id: `APP-${Date.now()}`,
    };

    setApplications((previous) => [newApplication, ...previous]);
  };

  const updateApplication = (id, formData) => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? { ...application, ...formData }
          : application
      )
    );
  };

  const deleteApplication = (id) => {
    setApplications((previous) =>
      previous.filter((application) => application.id !== id)
    );
  };

  return {
    applications,
    filteredApplications,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    addApplication,
    updateApplication,
    deleteApplication,
  };
};
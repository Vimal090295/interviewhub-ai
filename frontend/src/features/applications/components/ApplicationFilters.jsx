import { Search, Plus } from "lucide-react";

const ApplicationFilters = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onAdd,
}) => {
  return (
    <div className="application-filters">
      <div className="application-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search company, role or location..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <select
        value={statusFilter}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        <option value="All">All statuses</option>
        <option value="Applied">Applied</option>
        <option value="Shortlisted">Shortlisted</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>

      <button className="primary-button" onClick={onAdd}>
        <Plus size={18} />
        Add Application
      </button>
    </div>
  );
};

export default ApplicationFilters;
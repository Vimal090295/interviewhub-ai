import { useState } from "react";
import PageHeader from "../components/common/PageHeader";

import { useApplications } from "../features/applications/hooks/useApplications";

import ApplicationFilters from "../features/applications/components/ApplicationFilters";
import ApplicationTable from "../features/applications/components/ApplicationTable";
import ApplicationForm from "../features/applications/components/ApplicationForm";
import ApplicationDetails from "../features/applications/components/ApplicationDetails";
import DeleteConfirmation from "../features/applications/components/DeleteConfirmation";

const ApplicationsPage = () => {
  const {
    applications,
    filteredApplications,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    addApplication,
    updateApplication,
    deleteApplication,
  } = useApplications();

  const [showForm, setShowForm] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [editingApplication, setEditingApplication] = useState(null);
  const [deletingApplication, setDeletingApplication] = useState(null);

  const openAddForm = () => {
    setSelectedApplication(null);
    setEditingApplication(null);
    setShowForm(true);
  };

  const openEditForm = (application) => {
    setSelectedApplication(null);
    setEditingApplication(application);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingApplication) {
      updateApplication(editingApplication.id, formData);
    } else {
      addApplication(formData);
    }

    setShowForm(false);
    setEditingApplication(null);
  };

  const handleDelete = () => {
    deleteApplication(deletingApplication.id);
    setDeletingApplication(null);
    setSelectedApplication(null);
  };

  const handleView = (application) => {
    setSelectedApplication(application);
  };

  return (
    <>
      <PageHeader
        title="Job Applications"
        description="Track and manage your job search activities."
      />

      <div className="application-summary">
        <div>
          <span>Total Applications</span>
          <strong>{applications.length}</strong>
        </div>

        <div>
          <span>Interviews</span>
          <strong>
            {applications.filter((item) => item.status === "Interview").length}
          </strong>
        </div>

        <div>
          <span>Offers</span>
          <strong>
            {applications.filter((item) => item.status === "Offer").length}
          </strong>
        </div>

        <div>
          <span>Rejected</span>
          <strong>
            {applications.filter((item) => item.status === "Rejected").length}
          </strong>
        </div>
      </div>

      <ApplicationFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        onAdd={openAddForm}
      />

      <div className="applications-results">
        <div className="applications-results-header">
          <h3>All Applications</h3>
          <span>{filteredApplications.length} results</span>
        </div>

        <ApplicationTable
          applications={filteredApplications}
          onView={handleView}
          onEdit={openEditForm}
          onDelete={setDeletingApplication}
        />
      </div>

      {showForm && (
        <ApplicationForm
          initialData={editingApplication}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setShowForm(false);
            setEditingApplication(null);
          }}
        />
      )}

      {selectedApplication && (
        <ApplicationDetails
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
          onEdit={openEditForm}
        />
      )}

      {deletingApplication && (
        <DeleteConfirmation
          application={deletingApplication}
          onConfirm={handleDelete}
          onCancel={() => setDeletingApplication(null)}
        />
      )}
    </>
  );
};

export default ApplicationsPage;
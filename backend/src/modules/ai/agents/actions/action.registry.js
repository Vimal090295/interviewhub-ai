export const actionRegistry = {
  archive_application: {
    permission: "destructive",
    title: "Archive job application",
    description:
      "Move the selected job application into archived status.",
    approvalRequired: true,
  },

  update_application_status: {
    permission: "write",
    title: "Update job application status",
    description:
      "Change the status of an existing job application.",
    approvalRequired: true,
  },
};
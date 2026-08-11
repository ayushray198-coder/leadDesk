import api from "./axios";

// Create Lead
export const createLead = async (leadData) => {
  const response = await api.post("/lead", leadData);
  return response.data;
};

// Get All Leads
export const getAllLeads = async () => {
  const response = await api.get("/lead");
  return response.data;
};

// Update Lead Status
export const updateLeadStatus = async (id, status) => {
  const response = await api.patch(`/lead/${id}`, {
    status,
  });

  return response.data;
};

// Delete Lead
export const deleteLead = async (id) => {
  const response = await api.delete(`/lead/${id}`);
  return response.data;
};
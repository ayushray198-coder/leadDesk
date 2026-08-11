import * as leadApi from "../api/leadApi";

// Create Lead
export const createLead = async (leadData) => {
  try {
    return await leadApi.createLead(leadData);
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Get All Leads
export const getAllLeads = async () => {
  try {
    return await leadApi.getAllLeads();
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Update Lead Status
export const updateLeadStatus = async (id, status) => {
  try {
    return await leadApi.updateLeadStatus(id, status);
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Delete Lead
export const deleteLead = async (id) => {
  try {
    return await leadApi.deleteLead(id);
  } catch (error) {
    throw error.response?.data || error;
  }
};
import api from "./axios";

// Signup
export const signup = async (userData) => {
  const response = await api.post("/auth/signup", userData);
  return response.data;
};

// Verify OTP
export const verifyOTP = async (otpData) => {
  const response = await api.post("/auth/verify-otp", otpData);
  return response.data;
};

// Resend OTP
export const resendOTP = async (email) => {
  const response = await api.post("/auth/resend-otp", {
    email,
  });

  return response.data;
};

// Login
export const login = async (loginData) => {
  const response = await api.post("/auth/login", loginData);
  return response.data;
};

// Logout
export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};
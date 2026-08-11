import * as authApi from "../api/authApi";

// Signup
export const signup = async (userData) => {
  try {
    return await authApi.signup(userData);
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Verify OTP
export const verifyOTP = async (otpData) => {
  try {
    return await authApi.verifyOTP(otpData);
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Resend OTP
export const resendOTP = async (email) => {
  try {
    return await authApi.resendOTP(email);
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Login
export const login = async (loginData) => {
  try {
    return await authApi.login(loginData);
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Logout
export const logout = async () => {
  try {
    return await authApi.logout();
  } catch (error) {
    throw error.response?.data || error;
  }
};
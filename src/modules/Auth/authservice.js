import apiService from "../../services/apiService";
const authService = {

  login(data) {

    return apiService.post(
      "/Auth/Login",
      data
    );
  },

  register(data) {

    return apiService.post(
      "/auth/register",
      data
    );
  },

  forgotPassword(email) {

    return apiService.post(
      "/auth/forgot-password",
      { email }
    );
  },
};

export default authService;
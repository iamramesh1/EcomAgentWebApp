import axios from "axios";

import env from "../config/env";

const apiClient = axios.create({

  baseURL: env.USER_API_URL,

  timeout: 30000,

  headers: {
    "Content-Type": "application/json",
  },
});


// =====================================
// REQUEST INTERCEPTOR
// =====================================

apiClient.interceptors.request.use(

  (config) => {

    console.log(
      "FULL API URL =>",
      config.baseURL + config.url
    );

    const token =
      localStorage.getItem(
        "accessToken"
      );

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => {

    return Promise.reject(error);
  }
);


// =====================================
// RESPONSE INTERCEPTOR
// =====================================

apiClient.interceptors.response.use(

  (response) => response,

  async (error) => {

    const originalRequest =
      error?.config;

    // =================================
    // TOKEN EXPIRED
    // =================================

    if (

      error?.response?.status === 401 &&

      !originalRequest?._retry &&

      !originalRequest?.url?.includes(
        "/auth/refresh-token"
      )

    ) {

      originalRequest._retry = true;

      try {

        const refreshToken =
          localStorage.getItem(
            "refreshToken"
          );

        const response =
          await axios.post(

            `${env.USER_API_URL}/auth/refresh-token`,

            {
              refreshToken,
            }
          );

        const newAccessToken =
          response.data.accessToken;

        // SAVE NEW TOKEN

        localStorage.setItem(

          "accessToken",

          newAccessToken
        );

        // UPDATE HEADER

        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        // RETRY API

        return apiClient(
          originalRequest
        );

      } catch (refreshError) {

        console.log(
          "Refresh Token Expired"
        );

        // CLEAR STORAGE

        localStorage.removeItem(
          "accessToken"
        );

        localStorage.removeItem(
          "refreshToken"
        );

        localStorage.removeItem(
          "user"
        );

        localStorage.removeItem(
          "permissions"
        );

        localStorage.removeItem(
          "roles"
        );

        // REDIRECT LOGIN

        window.location.href =
          "/login";

        return Promise.reject(
          refreshError
        );
      }
    }

    // =================================
    // SERVER ERROR
    // =================================

    if (
      error?.response?.status === 500
    ) {

      console.log(
        "Internal Server Error"
      );
    }

    // =================================
    // FORBIDDEN
    // =================================

    if (
      error?.response?.status === 403
    ) {

      console.log(
        "Permission Denied"
      );
    }

    return Promise.reject(error);
  }
);

export default apiClient;
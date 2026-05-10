import apiClient from "./apiClient";

const apiService = {

  async get(url, params = {}) {

    const response =
      await apiClient.get(
        url,
        { params }
      );

    return response.data.data;
  },

  async post(url, data = {}) {

    const response =
      await apiClient.post(
        url,
        data
      );

    return response.data.data;
  },

  async put(url, data = {}) {

    const response =
      await apiClient.put(
        url,
        data
      );

    return response.data.data;
  },

  async delete(url) {

    const response =
      await apiClient.delete(url);

    return response.data.data;
  },
};

export default apiService;
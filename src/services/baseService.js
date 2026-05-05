import apiClient from "./apiClient";

class BaseService {
  constructor(endpoint) {
    this.endpoint = endpoint;
  }

  // GET ALL
  getAll(params) {
    return apiClient.get(this.endpoint, { params });
  }

  // GET BY ID
  getById(id) {
    return apiClient.get(`${this.endpoint}/${id}`);
  }

  // CREATE
  create(data) {
    return apiClient.post(this.endpoint, data);
  }

  // UPDATE
  update(id, data) {
    return apiClient.put(`${this.endpoint}/${id}`, data);
  }

  // DELETE
  delete(id) {
    return apiClient.delete(`${this.endpoint}/${id}`);
  }

  // BULK CREATE
  bulkCreate(data) {
    return apiClient.post(`${this.endpoint}/bulk`, data);
  }

  // CUSTOM PARAM CALL
  getWithParams(params) {
    return apiClient.get(this.endpoint, { params });
  }
}

export default BaseService;
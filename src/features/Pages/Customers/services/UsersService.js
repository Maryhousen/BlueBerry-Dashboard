import axiosInstance from "../../../../shared/services/AxiosIntance";

// GET /api/admin/users?search=&page=1&limit=15
export const getUsers = (page = 1, limit = 15, search = "") =>
  axiosInstance.get("/admin/users", { params: { page, limit, search } });

// DELETE /api/admin/users/:id
export const deleteUser = (id) =>
  axiosInstance.delete(`/admin/users/${id}`);

// GET /api/admin/users/:id
export const getUserById = (id) =>
  axiosInstance.get(`/admin/users/${id}`);

// POST /api/admin/users
export const createUser = (data) =>
  axiosInstance.post("/admin/users", data);

// PATCH /api/admin/users/:id
export const updateUser = (id, data) =>
  axiosInstance.patch(`/admin/users/${id}`, data);
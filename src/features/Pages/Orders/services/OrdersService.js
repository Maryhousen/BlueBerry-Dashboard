import axiosInstance from "../../../../shared/services/AxiosIntance";

export const getOrders = () =>
  axiosInstance.get("/orders");

export const getOrderById = (id) =>
  axiosInstance.get(`/orders/${id}`);

export const updateOrder = (id, data) =>
  axiosInstance.patch(`/orders/${id}`, data);

export const deleteOrder = (id) =>
  axiosInstance.delete(`/admin/orders/${id}`);

export const getUsersForDrivers = (page = 1) =>
  axiosInstance.get("/admin/users", { params: { page, limit: 50, search: "" } });
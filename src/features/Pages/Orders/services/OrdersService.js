import axiosInstance from "../../../../shared/services/AxiosIntance";

export const getOrders = () =>
  axiosInstance.get("/orders");

export const getOrderById = (id) =>
  axiosInstance.get(`/orders/${id}`);

export const updateOrder = (id, data) =>
  axiosInstance.patch(`/orders/${id}`, data);
import axiosInstance from "../../../../shared/services/AxiosIntance";

export const getProfile = () =>
  axiosInstance.get("/users/me");

export const changePassword = (data) =>
  axiosInstance.post("/users/change-password", data);
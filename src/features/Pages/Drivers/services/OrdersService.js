import axiosInstance from "../../../../shared/services/AxiosIntance";

const ORDERS_URL = "/orders";

export const ordersService = {
    
  getByTab: async ({ tab, page = 1, limit = 5 }) => {
    const response = await axiosInstance.get(ORDERS_URL, {
      params: { tab, page, limit },
      headers: { "x-auth-token": localStorage.getItem("accessToken") },
    });
    return response.data;
  },

  updateStatus: async (orderId, status) => {
    const response = await axiosInstance.patch(
      `${ORDERS_URL}/${orderId}`,
      { status },
      { headers: { "Content-Type": "application/json", "x-auth-token": localStorage.getItem("accessToken") } }
    );
    return response.data;
  },
};
import axiosInstance from "../../../../shared/services/AxiosIntance";

const DISCOUNTS_URL = "/admin/discounts";

export const discountsService = {
  // GET /api/admin/discounts
  getAll: async () => {
    const response = await axiosInstance.get(DISCOUNTS_URL);
    return response.data;
  },

  // GET /api/admin/discounts/:id
  getById: async (id) => {
    const response = await axiosInstance.get(`${DISCOUNTS_URL}/${id}`);
    return response.data;
  },

  // POST /api/admin/discounts
  create: async (data) => {
    const response = await axiosInstance.post(DISCOUNTS_URL, data);
    return response.data;
  },

  // DELETE /api/admin/discounts/:id
  delete: async (id) => {
    const response = await axiosInstance.delete(`${DISCOUNTS_URL}/${id}`);
    return response.data;
  },
};
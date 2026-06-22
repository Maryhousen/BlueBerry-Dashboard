import axiosInstance from "../../../../shared/services/AxiosIntance";

const CATEGORIES_URL = "/admin/categories";

export const categoriesService = {
  // GET /api/admin/categories
  getAll: async () => {
    const response = await axiosInstance.get(CATEGORIES_URL);
    return response.data;
  },

  // GET /api/admin/categories/:id
  getById: async (id) => {
    const response = await axiosInstance.get(`${CATEGORIES_URL}/${id}`);
    return response.data;
  },

  // POST /api/admin/categories
  create: async (data) => {
    const response = await axiosInstance.post(CATEGORIES_URL, data);
    return response.data;
  },

  // PATCH /api/admin/categories/:id
  update: async (id, data) => {
    const response = await axiosInstance.patch(`${CATEGORIES_URL}/${id}`, data);
    return response.data;
  },

  // DELETE /api/admin/categories/:id
  delete: async (id) => {
    const response = await axiosInstance.delete(`${CATEGORIES_URL}/${id}`);
    return response.data;
  },
};
import axiosInstance from "../../../../shared/services/AxiosIntance";

const BANNERS_URL = "/admin/banners";

export const bannersService = {
  // GET /api/admin/banners
  getAll: async () => {
    const response = await axiosInstance.get(BANNERS_URL);
    return response.data;
  },

  // GET /api/admin/banners/:id
  getById: async (id) => {
    const response = await axiosInstance.get(`${BANNERS_URL}/${id}`);
    return response.data;
  },

  // POST /api/admin/banners
  // data لازم تكون FormData (فيها title, linkType, link, image)
  create: async (data) => {
    const response = await axiosInstance.post(BANNERS_URL, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // PATCH /api/admin/banners/:id
  // data لازم تكون FormData برضه، والصورة اختيارية هنا
  update: async (id, data) => {
    const response = await axiosInstance.patch(`${BANNERS_URL}/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // DELETE /api/admin/banners/:id
  delete: async (id) => {
    const response = await axiosInstance.delete(`${BANNERS_URL}/${id}`);
    return response.data;
  },
};
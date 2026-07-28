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

  // POST /api/admin/categories — multipart/form-data عشان الصورة ملف حقيقي
  create: async (formValues) => {
    const fd = new FormData();
    fd.append("name", formValues.name);
    fd.append("isActive", formValues.isActive);
    if (formValues.image) fd.append("image", formValues.image);

    const response = await axiosInstance.post(CATEGORIES_URL, fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // PATCH /api/admin/categories/:id
  update: async (id, formValues) => {
    const fd = new FormData();
    fd.append("name", formValues.name);
    fd.append("isActive", formValues.isActive);
    // بس لو اختار صورة جديدة، لو لأ سيب القديمة زي ما هي في الباك
    if (formValues.image) fd.append("image", formValues.image);

    const response = await axiosInstance.patch(`${CATEGORIES_URL}/${id}`, fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // DELETE /api/admin/categories/:id
  delete: async (id) => {
    const response = await axiosInstance.delete(`${CATEGORIES_URL}/${id}`);
    return response.data;
  },
};
import axiosInstance from "../../../../shared/services/AxiosIntance";

const ADMIN_BASE = "/admin/products";

export const productService = {

  // GET /api/admin/products
  listProducts: async (filters = {}) => {
    const params = new URLSearchParams();
    params.set("page",  filters.page  || 1);
    params.set("limit", filters.limit || 10);
    params.set("sort",  filters.sort  || "newest");

    if (filters.name)                          params.set("name",           filters.name);
    if (filters.isActive !== undefined)        params.set("isActive",       filters.isActive);
    if (filters.isMostRequested !== undefined) params.set("isMostRequested", filters.isMostRequested);

    const response = await axiosInstance.get(`${ADMIN_BASE}?${params}`);
    const apiData  = response.data;

    return {
      data:       apiData.Data?.items ?? [],
      pagination: apiData.Data?.meta  ?? { page: 1, limit: 10, total: 0, pages: 1 },
    };
  },

  // GET /api/admin/products/:id
  getProduct: async (id) => {
    const response = await axiosInstance.get(`${ADMIN_BASE}/${id}`);
    return response.data;
  },

  // POST /api/admin/products  — multipart/form-data زي الـ Collection بالظبط
  createProduct: async (formValues) => {
    const fd = new FormData();

    fd.append("name", formValues.name);
    fd.append("details", formValues.details || "");
    fd.append("price", formValues.price);
    fd.append("category", formValues.category);
    fd.append("isActive", formValues.isActive);
    fd.append("isMostRequested", formValues.isMostRequested);

    if (formValues.offerPrice)   fd.append("offerPrice", formValues.offerPrice);
    if (formValues.offerEndDate) fd.append("offerEndDate", formValues.offerEndDate);
    if (formValues.sizes)        fd.append("sizes", JSON.stringify(formValues.sizes));

    // الصور - ملفات حقيقية
    (formValues.images || []).forEach((file) => {
      fd.append("images", file); // نفس الـ key "images" في الـ Collection
    });

    // مهم جدًا: متحطش Content-Type يدوي هنا — سيب axios يحطه لوحده
    // عشان يضيف الـ boundary الصحيح لملفات الـ multipart
    const response = await axiosInstance.post(ADMIN_BASE, fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

 
  updateProduct: async (id, formValues) => {
    const fd = new FormData();

    fd.append("name", formValues.name);
    fd.append("details", formValues.details || "");
    fd.append("price", formValues.price);
    fd.append("category", formValues.category);
    fd.append("isActive", formValues.isActive);
    fd.append("isMostRequested", formValues.isMostRequested);

    if (formValues.offerPrice)   fd.append("offerPrice", formValues.offerPrice);
    if (formValues.offerEndDate) fd.append("offerEndDate", formValues.offerEndDate);
    if (formValues.sizes)        fd.append("sizes", JSON.stringify(formValues.sizes));
    if (formValues.imagesToKeep) fd.append("imagesToKeep", JSON.stringify(formValues.imagesToKeep));

    // الصور بتتبعت بس لو المستخدم اختار صور جديدة
    (formValues.images || []).forEach((file) => {
      fd.append("images", file);
    });

    const response = await axiosInstance.patch(`${ADMIN_BASE}/${id}`, fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // DELETE /api/admin/products/:id
  deleteProduct: async (id) => {
    const response = await axiosInstance.delete(`${ADMIN_BASE}/${id}`);
    return response.data;
  },

  // PATCH /api/admin/products/:id/featured
  toggleFeatured: async (id, isMostRequested) => {
    const response = await axiosInstance.patch(`${ADMIN_BASE}/${id}/featured`, { isMostRequested });
    return response.data;
  },
};
import axiosInstance from "../../../../shared/services/AxiosIntance";

const ADMIN_BASE = "/admin/products";

export const productService = {

  // GET /api/admin/products
  listProducts: async (filters = {}) => {
    const params = new URLSearchParams();
    params.set("page",  filters.page  || 1);
    params.set("limit", filters.limit || 10);
    params.set("sort",  filters.sort  || "newest");

    // ✅ بس ابعتهم لو اتحددوا صراحةً — متبعتش قيمة افتراضية
    if (filters.name)                          params.set("name",           filters.name);
    if (filters.isActive !== undefined)        params.set("isActive",       filters.isActive);
    if (filters.isMostRequested !== undefined) params.set("isMostRequested", filters.isMostRequested);

    const response = await axiosInstance.get(`${ADMIN_BASE}?${params}`);
    const apiData  = response.data; // { StatusCode, Message, Data: { items, meta } }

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

  // POST /api/admin/products
  createProduct: async (data) => {
    const response = await axiosInstance.post(ADMIN_BASE, data);
    return response.data;
  },

  // PATCH /api/admin/products/:id
  updateProduct: async (id, data) => {
    const response = await axiosInstance.patch(`${ADMIN_BASE}/${id}`, data);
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
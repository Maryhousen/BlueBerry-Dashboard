import axiosInstance from "../../../../shared/services/AxiosIntance";

/**
 * الحصول على قائمة المستخدمين مع البحث والترقيم
 * GET /api/admin/users?search=&page=1&limit=15
 */
export const getUsers = (page = 1, limit = 15, search = "") =>
  axiosInstance.get("/admin/users", { params: { page, limit, search } });

/**
 * الحصول على بيانات مستخدم معين
 * GET /api/admin/users/:id
 */
export const getUserById = (id) =>
  axiosInstance.get(`/admin/users/${id}`);

/**
 * إضافة مستخدم جديد
 * POST /api/admin/users
 */
export const createUser = (data) =>
  axiosInstance.post("/admin/users", {
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    password: data.password,
    role: data.role || "زبون",
  });

/**
 * تحديث بيانات مستخدم
 * PATCH /api/admin/users/:id
 */
export const updateUser = (id, data) =>
  axiosInstance.patch(`/admin/users/${id}`, {
    fullName: data.fullName,
    phone: data.phone,
    role: data.role,
    ...(data.password
      ? {
          password: data.password,
          confirmPassword: data.confirmPassword,
        }
      : {}),
  });

/**
 * حذف مستخدم
 * DELETE /api/admin/users/:id
 */
export const deleteUser = (id) =>
  axiosInstance.delete(`/admin/users/${id}`);
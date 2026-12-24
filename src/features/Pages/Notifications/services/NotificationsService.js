import axiosInstance from "../../../../shared/services/AxiosIntance";

const NOTIF_URL = "/admin/order-notifications";
const PUSH_URL  = "/admin/push/broadcast";
const USERS_URL = "/admin/users"; 

export const notificationsService = {
  getAll: async () => {
    const res = await axiosInstance.get(NOTIF_URL);
    return res.data?.Data?.items ?? [];
  },

  markRead: async (id) => {
    const res = await axiosInstance.patch(`${NOTIF_URL}/${id}/read`);
    return res.data;
  },

  delete: async (id) => {
    const res = await axiosInstance.delete(`${NOTIF_URL}/${id}`);
    return res.data;
  },

  // نفس الـ endpoint لحالتين: بث عام أو مستخدم محدد
  sendPush: async ({ title, message, user, isGlobal }) => {
    const payload = { title, message, isGlobal };
    if (!isGlobal && user) payload.user = user;

    const res = await axiosInstance.post(PUSH_URL, payload);
    return res.data;
  },

  getUsers: async () => {
    const res = await axiosInstance.get(USERS_URL);
    const data = res.data?.Data?.items ?? res.data?.Data ?? res.data;
    return Array.isArray(data) ? data : [];
  },
};
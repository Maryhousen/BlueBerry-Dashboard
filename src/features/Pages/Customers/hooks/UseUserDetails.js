import { useState, useEffect, useCallback } from "react";
import { getUserById, deleteUser, updateUser } from "../services/UsersService";

/**
 * Hook مسؤول عن جلب بيانات مستخدم واحد بالـ ID وإدارة حالاته
 */
const useUserDetails = (id) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getUserById(id);
      setUser(res.data?.Data ?? res.data) 
    } catch (err) {
      setError(
        err.response?.data?.message || "حدث خطأ أثناء جلب بيانات المستخدم"
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const removeUser = async () => {
    await deleteUser(id);
  };

  const editUser = async (data) => {
    const res = await updateUser(id, data);
    setUser(res.data?.data ?? res.data);
    return res;
  };

  return { user, loading, error, refetch: fetchUser, removeUser, editUser };
};

export default useUserDetails;
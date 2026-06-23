import { useState, useEffect, useCallback } from "react";
import { getUsers, deleteUser, createUser, updateUser } from "../services/UsersService";
import { confirmDelete, showError, showSuccess } from "../../../../shared/components/ConfirmDelete";

const PAGE_SIZE = 15;

const useUsers = () => {
  const [users, setUsers]           = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");
  const [search, setSearch]         = useState("");
  const [page, setPage]             = useState(1);
  const [meta, setMeta]             = useState({ total: 0, pages: 1 });

  const fetchUsers = useCallback(async (p = 1, q = search) => {
    setLoading(true);
    setError("");
    try {
      const res  = await getUsers(p, PAGE_SIZE, q);
      const body = res.data;                   
      const data = body.Data;                  
      setUsers(data.items ?? []);
      setMeta(data.meta ?? { total: 0, pages: 1 });
      setPage(data.meta?.page ?? p);
    } catch {
      setError("حدث خطأ أثناء تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, [search]);

  // re-fetch when page changes
  useEffect(() => { fetchUsers(page, search); }, [page, fetchUsers]);

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => { setPage(1); fetchUsers(1, search); }, 400);
    return () => clearTimeout(t);
  }, [search, fetchUsers]);

  const handleDelete = async (row) => {
    if (!(await confirmDelete(`هل أنت متأكد من حذف "${row.fullName}"؟`))) return;
    try {
      await deleteUser(row._id);             
      fetchUsers(page, search);
      showSuccess("تم حذف المستخدم بنجاح");
    } catch {
      showError("حدث خطأ أثناء الحذف");
    }
  };

  const handleAdd = async (formData) => {
    try {
      await createUser(formData);
      showSuccess("تم إضافة المستخدم بنجاح");
      fetchUsers(1, "");
      return true;
    } catch (err) {
      showError(err.response?.data?.message || "حدث خطأ أثناء الإضافة");
      return false;
    }
  };

  const handleUpdate = async (userId, formData) => {
    try {
      await updateUser(userId, formData);
      showSuccess("تم تحديث المستخدم بنجاح");
      fetchUsers(page, search);
      return true;
    } catch (err) {
      showError(err.response?.data?.message || "حدث خطأ أثناء التحديث");
      return false;
    }
  };

  const from  = (page - 1) * PAGE_SIZE + 1;
  const to    = Math.min(page * PAGE_SIZE, meta.total);
  const pages = Array.from({ length: meta.pages }, (_, i) => i + 1);

  return {
    users,
    loading,
    error,
    search,
    setSearch,
    pagination: {
      from,
      to,
      total:   meta.total,
      current: page,
      pages,
      onPrev:  () => setPage((p) => Math.max(1, p - 1)),
      onNext:  () => setPage((p) => Math.min(meta.pages, p + 1)),
      onPage:  (p) => setPage(p),
    },
    handleDelete,
    handleAdd,
    handleUpdate,
    refetch: () => fetchUsers(page, search),
  };
};

export default useUsers;
import { useState, useEffect } from "react";
import { getOrders, getOrderById, updateOrder, deleteOrder } from "../services/OrdersService";
import { confirmDelete, showError, showSuccess } from "../../../../shared/components/ConfirmDelete";

const useOrders = () => {
  const [orders, setOrders]               = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalLoading, setModalLoading]   = useState(false);
  const [updating, setUpdating]           = useState(false);
  const [deletingId, setDeletingId]       = useState(null);
  const [search, setSearch]               = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getOrders();
        setOrders(res.data?.Data.items || []);
      } catch {
        setError("حدث خطأ أثناء تحميل الطلبات");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleViewOrder = async (id) => {
    setModalLoading(true);
    try {
      const res = await getOrderById(id);
      setSelectedOrder(res.data?.Data);
    } catch {
      setError("حدث خطأ أثناء تحميل تفاصيل الطلب");
    } finally {
      setModalLoading(false);
    }
  };

  const handleCloseModal = () => setSelectedOrder(null);

  /**
   * تحديث الطلب (حالة و/أو مندوب) وتحديث الـ state محليًا
   * من غير إعادة جلب كل القائمة من السيرفر
   */
  const handleUpdateOrder = async (id, data) => {
    setUpdating(true);
    setError("");
    try {
      const res = await updateOrder(id, data);
      const updated = res.data?.Data;

      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, ...updated } : o))
      );
      setSelectedOrder((prev) => (prev ? { ...prev, ...updated } : prev));

      return true;
    } catch {
      setError("حدث خطأ أثناء تحديث الطلب");
      return false;
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!(await confirmDelete("هل أنت متأكد من حذف هذا الطلب؟"))) return;

    setDeletingId(id);
    setError("");
    try {
      await deleteOrder(id);
      setOrders((prev) => prev.filter((order) => order._id !== id));
      setSelectedOrder((prev) => (prev?._id === id ? null : prev));
      showSuccess("تم حذف الطلب بنجاح");
    } catch {
      setError("حدث خطأ أثناء حذف الطلب");
      showError("حدث خطأ أثناء حذف الطلب");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const name = o.guestDetails?.fullName || o.user?.fullName || "";
    return (
      name.includes(search) ||
      o._id.includes(search) ||
      o.phone?.includes(search)
    );
  });

  return {
    orders: filteredOrders,
    loading,
    error,
    search,
    setSearch,
    selectedOrder,
    modalLoading,
    updating,
    deletingId,
    handleViewOrder,
    handleCloseModal,
    handleUpdateOrder,
    handleDeleteOrder,
  };
};

export default useOrders;
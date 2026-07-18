import { useState, useEffect } from "react";
import { getOrders, getOrderById, updateOrder } from "../services/OrdersService";

const useOrders = () => {
  const [orders, setOrders]               = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalLoading, setModalLoading]   = useState(false);
  const [updating, setUpdating]           = useState(false);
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
    handleViewOrder,
    handleCloseModal,
    handleUpdateOrder,
  };
};

export default useOrders;
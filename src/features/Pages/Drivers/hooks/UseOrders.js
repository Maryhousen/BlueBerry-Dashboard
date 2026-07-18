import { useState, useEffect, useCallback } from "react";
import { ordersService } from "../services/OrdersService";

const useOrders = (initialTab = "current") => {
  const [tab, setTab] = useState(initialTab);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setError(null);
    try {
      const response = await ordersService.getByTab({
        tab,
        page: pageNumber,
        limit: 5,
      });

      if (response.StatusCode === 200) {
        setOrders(response.Data?.items ?? []);
        setTotalPages(response.Data?.meta?.pages ?? 1);
      } else {
        setError(response.Message || "حدث خطأ أثناء تحميل الطلبات");
      }
    } catch (err) {
      setError(err?.response?.data?.Message || "تعذر الاتصال بالخادم");
    } finally {
      if (showLoading) setLoading(false);
    }
  }, [tab, pageNumber]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const changeTab = (newTab) => {
    setTab(newTab);
    setPageNumber(1);
  };

  return {
    tab,
    orders,
    loading,
    error,
    pageNumber,
    totalPages,
    setPageNumber,
    changeTab,
    refetch: fetchOrders,
  };
};

export default useOrders;
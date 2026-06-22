import { useState, useEffect, useCallback } from "react";
import { discountsService } from "../services/DiscountsService";

export const useDiscounts = () => {
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  const fetchDiscounts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await discountsService.getAll();
      setDiscounts(Array.isArray(res.Data) ? res.Data : []);
    } catch {
      setError("حدث خطأ أثناء تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  const createDiscount = async (payload) => {
    const res = await discountsService.create(payload);
    await fetchDiscounts();
    return res;
  };

  const deleteDiscount = async (id) => {
    await discountsService.delete(id);
    setDiscounts((prev) => prev.filter((d) => d._id !== id));
  };

  useEffect(() => { fetchDiscounts(); }, [fetchDiscounts]);

  return {
    discounts,
    loading,
    error,
    refetch: fetchDiscounts,
    createDiscount,
    deleteDiscount,
  };
};
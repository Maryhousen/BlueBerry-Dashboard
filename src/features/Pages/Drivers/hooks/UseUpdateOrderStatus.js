import { useState } from "react";
import { ordersService } from "../services/OrdersService";

const useUpdateOrderStatus = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateStatus = async (orderId, status) => {
    setLoading(true);
    setError(null);
    try {
      const response = await ordersService.updateStatus(orderId, status);
      if (response.StatusCode === 200) {
        return { success: true, data: response.Data };
      }
      setError(response.Message || "تعذر تحديث حالة الطلب");
      return { success: false, message: response.Message };
    } catch (err) {
      const msg = err?.response?.data?.Message || "حدث خطأ غير متوقع";
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  return { updateStatus, loading, error };
};

export default useUpdateOrderStatus;
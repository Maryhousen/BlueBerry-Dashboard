import React, { useState } from "react";
import useOrders from "./hooks/UseOrders";
import useUpdateOrderStatus from "./hooks/UseUpdateOrderStatus";
import OrderTabs from "./components/OrderTabs";
import OrdersTable from "./components/OrdersTable";
import OrderDetailsModal from "./components/OrderDetailsModal";
import { ORDER_TABS } from "./constants/OrderEnums";

const Drivers = () => {
  const { tab, orders, loading, error, pageNumber, totalPages, setPageNumber, changeTab, refetch } =
    useOrders(ORDER_TABS.CURRENT);
  const { updateStatus, loading: updating } = useUpdateOrderStatus();

  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleView = (orderId) => {
    const order = orders.find((o) => o._id === orderId);
    setSelectedOrder(order);
  };

  const handleUpdateStatus = async (orderId, status) => {
    const result = await updateStatus(orderId, status);
    if (result.success) {
      setSelectedOrder(null);
      await refetch(false);
    }
  };

  return (
    <div dir="rtl" className="p-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
      <h1 className="text-xl font-bold text-[#1a2e4a] mb-6">إدارة الطلبات</h1>

      <OrderTabs activeTab={tab} onChange={changeTab} />

      {error && (
        <div className="mb-4 rounded-xl bg-[#FDEAEA] text-[#C0392B] text-sm px-4 py-3">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#E8EFF8] shadow-sm">
        {loading ? (
          <div className="text-center py-16 text-[#7A9BBF] text-sm">جاري التحميل...</div>
        ) : (
          <OrdersTable orders={orders} onView={handleView} />
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            disabled={pageNumber <= 1}
            className="px-3 py-1.5 rounded-lg text-sm bg-[#E8EFF8] text-[#3F5E8C] disabled:opacity-40 border-none cursor-pointer"
          >
            السابق
          </button>
          <span className="text-sm text-[#7A9BBF]">
            {pageNumber} / {totalPages}
          </span>
          <button
            onClick={() => setPageNumber((p) => Math.min(totalPages, p + 1))}
            disabled={pageNumber >= totalPages}
            className="px-3 py-1.5 rounded-lg text-sm bg-[#E8EFF8] text-[#3F5E8C] disabled:opacity-40 border-none cursor-pointer"
          >
            التالي
          </button>
        </div>
      )}

      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onUpdateStatus={handleUpdateStatus}
          updating={updating}
        />
      )}
    </div>
  );
};

export default Drivers;
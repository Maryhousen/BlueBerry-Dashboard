import useOrders from "./hooks/UseOrders";
import OrdersTable from "./components/OrdersTable";
import OrderDetailsModal from "./components/OrderDetailsModal";
import Loading from "../../../shared/components/Loading";

const Orders = () => {
  const {
    orders,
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
  } = useOrders();

  return (
    <div dir="rtl" className="flex flex-col gap-6" style={{ fontFamily: "'Cairo', sans-serif" }}>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#1a2e4a]">الطلبات</h2>
          <p className="text-sm text-[#7A9BBF] mt-0.5">إجمالي {orders.length} طلب</p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث باسم العميل أو الهاتف..."
          className="w-full sm:w-64 rounded-xl px-4 py-2.5 text-sm outline-none bg-white border-[1.5px] border-[#C8D8EE] text-[#1a2e4a] placeholder-[#7A9BBF] focus:border-[#3F5E8C] transition-colors"
          style={{ fontFamily: "'Cairo', sans-serif" }}
        />
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
          {error}
        </div>
      )}

      <div className="bg-white border border-[#C8D8EE] rounded-2xl shadow-[0_2px_12px_rgba(63,94,140,0.08)] overflow-hidden">
        {loading ? (
          <Loading />
        ) : (
          <OrdersTable
            orders={orders}
            onView={handleViewOrder}
            onDelete={handleDeleteOrder}
            deletingId={deletingId}
          />
        )}
      </div>

      {modalLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <Loading />
        </div>
      )}
      {selectedOrder && !modalLoading && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={handleCloseModal}
          onUpdate={handleUpdateOrder}
          updating={updating}
        />
      )}

    </div>
  );
};

export default Orders;
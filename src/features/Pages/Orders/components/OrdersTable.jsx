import OrderStatusBadge from "./OrderStatusBadge";
import { DeleteIcon } from "../../../../shared/components/Icons";

const OrdersTable = ({ orders, onView, onDelete, deletingId }) => {
  if (orders.length === 0) {
    return (
      <div className="text-center py-16 text-[#7A9BBF] text-sm">
        لا توجد طلبات
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" style={{ fontFamily: "'Cairo', sans-serif" }}>
        <thead>
          <tr className="bg-[#F0F4FA] text-[#3F5E8C] text-xs font-semibold">
            <th className="px-4 py-3 text-right rounded-r-xl">العميل</th>
            <th className="px-4 py-3 text-right">الهاتف</th>
            <th className="px-4 py-3 text-right">المنتجات</th>
            <th className="px-4 py-3 text-right">الإجمالي</th>
            <th className="px-4 py-3 text-right">الحالة</th>
            <th className="px-4 py-3 text-right">التاريخ</th>
            <th className="px-4 py-3 text-right rounded-l-xl">إجراء</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E8EFF8]">
          {orders.map((order) => (
            <tr key={order._id} className="hover:bg-[#F8FAFD] transition-colors">
              <td className="px-4 py-3 font-medium text-[#1a2e4a]">
                {order.guestDetails?.fullName || order.user?.fullName || "—"}
              </td>
              <td className="px-4 py-3 text-[#3F5E8C]">{order.phone || "—"}</td>
              <td className="px-4 py-3 text-[#7A9BBF]">
                {(order.items ?? []).reduce((total, item) => total + item.quantity, 0)} منتج
              </td>
              <td className="px-4 py-3 font-bold text-[#1a2e4a]">
                {order.finalPrice?.toLocaleString()} ل.س
              </td>
              <td className="px-4 py-3">
                <OrderStatusBadge status={order.status} />
              </td>
              <td className="px-4 py-3 text-[#7A9BBF]">
                {new Date(order.createdAt).toLocaleDateString("ar-EG")}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                <button
                  onClick={() => onView(order._id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E8EFF8] text-[#3F5E8C] hover:bg-[#3F5E8C] hover:text-white transition-colors border-none cursor-pointer"
                >
                  عرض
                </button>
                <button
                  onClick={() => onDelete(order._id)}
                  disabled={deletingId === order._id}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-100 transition-colors border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  title="حذف"
                  aria-label="حذف الطلب"
                >
                  <DeleteIcon className="w-4 h-4" />
                </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;
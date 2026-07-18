import React from "react";
import OrderStatusBadge from "./OrderStatusBadge";

const OrderDetailsModal = ({ order, onClose, onUpdateStatus, updating }) => {
  if (!order) return null;

  const handleMarkDelivered = () => {
    onUpdateStatus(order._id, "تم التوصيل");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div
        dir="rtl"
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#C8D8EE] overflow-hidden"
        style={{ fontFamily: "'Cairo', sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F0F4FA] border-b border-[#C8D8EE]">
          <h3 className="text-base font-bold text-[#1a2e4a]">تفاصيل الطلب</h3>
          <button
            onClick={onClose}
            className="text-[#7A9BBF] hover:text-[#1a2e4a] transition-colors bg-transparent border-none cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#7A9BBF]">الحالة</span>
            <OrderStatusBadge status={order.status} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-[#7A9BBF]">العميل</span>
            <span className="text-sm font-semibold text-[#1a2e4a]">
              {order.guestDetails?.fullName || order.user?.fullName || "—"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-[#7A9BBF]">الهاتف</span>
            <span className="text-sm font-semibold text-[#1a2e4a]" dir="ltr">
              {order.phone || "—"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-[#7A9BBF]">التاريخ</span>
            <span className="text-sm text-[#3F5E8C]">
              {new Date(order.createdAt).toLocaleDateString("ar-EG")}
            </span>
          </div>

          <div className="border-t border-[#E8EFF8] pt-4">
            <p className="text-xs text-[#7A9BBF] mb-2">المنتجات ({order.items?.length ?? 0})</p>
            <div className="space-y-2">
              {order.items?.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                   <span className="text-[#1a2e4a]">{item.product?.name}</span>
                    <span className="text-[#7A9BBF]">× {item.quantity}</span>
                </div>
                ))}
            </div>
          </div>

          <div className="border-t border-[#E8EFF8] pt-4 flex items-center justify-between">
            <span className="text-sm font-bold text-[#1a2e4a]">الإجمالي</span>
            <span className="text-lg font-bold text-[#1a2e4a]">
              {order.finalPrice?.toLocaleString()} ل.س
            </span>
          </div>
        </div>

        {/* Footer */}
        {order.status !== "تم التوصيل" && (
          <div className="px-6 py-4 bg-[#F8FAFD] border-t border-[#C8D8EE]">
            <button
              onClick={handleMarkDelivered}
              disabled={updating}
              className="w-full py-2.5 rounded-xl text-sm font-semibold bg-[#3F5E8C] text-white hover:bg-[#1a2e4a] transition-colors border-none cursor-pointer disabled:opacity-60"
            >
              {updating ? "جاري التحديث..." : "تحديد كـ تم التوصيل"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderDetailsModal;
import { useState } from "react";
import OrderStatusBadge from "./OrderStatusBadge";
import OrderStatusSelect from "./OrderStatusSelect";
import DriverSelect from "./DriverSelect";

const OrderDetailsModal = ({ order, onClose, onUpdate, updating }) => {
  const [status, setStatus] = useState(order?.status || "");
  const [driver, setDriver] = useState(order?.driver?._id || order?.driver || "");

  if (!order) return null;

  const hasChanges = status !== order.status || driver !== (order.driver?._id || order.driver || "");

  const handleSave = async () => {
    const payload = {};
    if (status !== order.status) payload.status = status;
    if (driver !== (order.driver?._id || order.driver || "")) payload.driver = driver;

    if (Object.keys(payload).length === 0) return;
    await onUpdate(order._id, payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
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
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="px-6 py-5 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">

          {/* Info */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#7A9BBF] font-semibold">العميل</span>
              <span className="text-[#1a2e4a] font-medium">
                {order.guestDetails?.fullName || order.user?.fullName || "—"}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#7A9BBF] font-semibold">الهاتف</span>
              <span className="text-[#1a2e4a] font-medium">{order.phone || "—"}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#7A9BBF] font-semibold">الحالة الحالية</span>
              <OrderStatusBadge status={order.status} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#7A9BBF] font-semibold">طريقة الدفع</span>
              <span className="text-[#1a2e4a] font-medium">{order.payment?.method || "—"}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#7A9BBF] font-semibold">العنوان</span>
              <span className="text-[#1a2e4a] font-medium">
                {order.addresses?.[0]
                  ? `${order.addresses[0].label} - ${order.addresses[0].street}`
                  : "—"}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#7A9BBF] font-semibold">التاريخ</span>
              <span className="text-[#1a2e4a] font-medium">
                {new Date(order.createdAt).toLocaleDateString("ar-EG")}
              </span>
            </div>
          </div>

          {/* Note */}
          {order.note && (
            <div className="bg-[#F0F4FA] rounded-xl px-4 py-3 text-sm text-[#3F5E8C]">
              <span className="font-semibold">ملاحظة: </span>{order.note}
            </div>
          )}

          {/* ── تعيين المندوب وتغيير الحالة ── */}
          <div className="bg-[#F8FAFD] rounded-xl p-4 border border-[#E8EFF8] flex flex-col gap-3">
            <span className="text-sm font-bold text-[#1a2e4a]">إدارة الطلب</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#7A9BBF] font-semibold">حالة الطلب</label>
                <OrderStatusSelect value={status} onChange={setStatus} disabled={updating} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#7A9BBF] font-semibold">المندوب</label>
                <DriverSelect value={driver} onChange={setDriver} disabled={updating} />
              </div>
            </div>
            <button
              onClick={handleSave}
              disabled={!hasChanges || updating}
              className="self-start px-4 py-2 rounded-lg text-sm font-semibold bg-[#3F5E8C] text-white hover:bg-[#324a70] transition-colors disabled:opacity-40 disabled:cursor-not-allowed border-none cursor-pointer"
            >
              {updating ? "جاري الحفظ..." : "حفظ التغييرات"}
            </button>
          </div>

          {/* Items */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold text-[#1a2e4a]">المنتجات</span>
            {order.items?.map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#F8FAFD] rounded-xl p-3 border border-[#E8EFF8]">
                <img
                  src={item.product?.images?.[0]}
                  alt={item.product?.name}
                  className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1a2e4a] truncate">{item.product?.name}</p>
                  <p className="text-xs text-[#7A9BBF]">
                    {item.quantity} × {item.priceAtOrder?.toLocaleString()} ل.س
                  </p>
                </div>
                <span className="text-sm font-bold text-[#3F5E8C] flex-shrink-0">
                  {(item.quantity * item.priceAtOrder)?.toLocaleString()} ل.س
                </span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-[#E8EFF8] pt-3 flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between text-[#7A9BBF]">
              <span>المجموع</span>
              <span>{order.totalPrice?.toLocaleString()} ل.س</span>
            </div>
            {order.discountPercentage > 0 && (
              <div className="flex justify-between text-green-600">
                <span>الخصم ({order.discountPercentage}%)</span>
                <span>- {(order.totalPrice - order.finalPrice)?.toLocaleString()} ل.س</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-[#1a2e4a] text-base">
              <span>الإجمالي</span>
              <span>{order.finalPrice?.toLocaleString()} ل.س</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
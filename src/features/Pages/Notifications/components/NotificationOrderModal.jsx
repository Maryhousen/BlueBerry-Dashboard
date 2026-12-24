import OrderStatusBadge from "../../Orders/components/OrderStatusBadge";

const NotificationOrderModal = ({ isOpen, order, loading, error, onClose }) => {
  if (!isOpen) return null;

  const customerName = order?.guestDetails?.fullName || order?.user?.fullName || "—";
  const orderTotal = order?.finalPrice ?? order?.totalPrice;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        dir="rtl"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#C8D8EE] bg-white shadow-2xl"
        style={{ fontFamily: "'Cairo', sans-serif" }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#C8D8EE] bg-[#F0F4FA] px-6 py-4">
          <h3 className="text-base font-bold text-[#1a2e4a]">تفاصيل الطلب</h3>
          <button
            onClick={onClose}
            className="cursor-pointer border-none bg-transparent text-[#7A9BBF] transition-colors hover:text-[#1a2e4a]"
            aria-label="إغلاق"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 px-6 py-12 text-sm text-[#7A9BBF]">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#C8D8EE] border-t-[#3F5E8C]" />
            جاري تحميل تفاصيل الطلب...
          </div>
        ) : error ? (
          <div className="px-6 py-8 text-center text-sm text-red-600">{error}</div>
        ) : order ? (
          <div className="flex max-h-[75vh] flex-col gap-4 overflow-y-auto px-6 py-5">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#7A9BBF]">العميل</span>
                <span className="font-medium text-[#1a2e4a]">{customerName}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#7A9BBF]">الهاتف</span>
                <span className="font-medium text-[#1a2e4a]" dir="ltr">{order.phone || "—"}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#7A9BBF]">الحالة</span>
                <OrderStatusBadge status={order.status} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#7A9BBF]">طريقة الدفع</span>
                <span className="font-medium text-[#1a2e4a]">{order.payment?.method || "—"}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#7A9BBF]">العنوان</span>
                <span className="font-medium text-[#1a2e4a]">
                  {order.addresses?.[0]
                    ? `${order.addresses[0].label || ""} ${order.addresses[0].street || ""}`.trim()
                    : "—"}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#7A9BBF]">التاريخ</span>
                <span className="font-medium text-[#1a2e4a]">
                  {order.createdAt ? new Date(order.createdAt).toLocaleDateString("ar-EG") : "—"}
                </span>
              </div>
            </div>

            {order.note && (
              <div className="rounded-xl bg-[#F0F4FA] px-4 py-3 text-sm text-[#3F5E8C]">
                <span className="font-semibold">ملاحظة: </span>
                {order.note}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold text-[#1a2e4a]">المنتجات</span>
              {order.items?.length ? order.items.map((item, index) => (
                <div
                  key={item._id || item.product?._id || index}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E8EFF8] bg-[#F8FAFD] p-3"
                >
                  <span className="text-sm font-medium text-[#1a2e4a]">
                    {item.product?.name || "منتج"}
                  </span>
                  <span className="text-xs text-[#7A9BBF]">الكمية: {item.quantity ?? 0}</span>
                </div>
              )) : (
                <p className="text-sm text-[#7A9BBF]">لا توجد تفاصيل للمنتجات</p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#E8EFF8] pt-3">
              <span className="text-sm font-bold text-[#1a2e4a]">الإجمالي</span>
              <span className="text-base font-bold text-[#1a2e4a]">
                {orderTotal?.toLocaleString("ar-EG") ?? "—"} ل.س
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default NotificationOrderModal;

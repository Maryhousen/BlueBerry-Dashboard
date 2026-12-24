import { useState, useEffect } from "react";
import { notificationsService } from "./services/NotificationsService";
import SendPushModal from "./components/SendPushModal";
import NotificationOrderModal from "./components/NotificationOrderModal";
import { getOrderById } from "../Orders/services/OrdersService";
import { confirmDelete, showError, showSuccess } from "../../../shared/components/ConfirmDelete";
import { BellIcon, CheckIcon, DeleteIcon, SendIcon, ShowIcon } from "../../../shared/components/Icons";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notificationsService.getAll();
      setNotifications(data);
    } catch {
      setError("حدث خطأ أثناء جلب الإشعارات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await notificationsService.markRead(id);
      setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, read: true } : n)));
    } catch {
      // silent
    }
  };

  const handleMarkAllRead = () => {
    notifications.filter((n) => !n.read).forEach((n) => handleMarkRead(n._id));
  };

  const handleViewOrder = async (notification) => {
    const orderReference = notification.order;
    const orderId = orderReference?._id || orderReference?.id || orderReference;

    setOrderModalOpen(true);
    setSelectedOrder(null);
    setOrderError("");

    if (typeof orderId !== "string") {
      if (orderReference && typeof orderReference === "object") {
        setSelectedOrder(orderReference);
      } else {
        setOrderError("لا تتوفر تفاصيل الطلب لهذا الإشعار");
      }
      return;
    }

    setOrderLoading(true);
    try {
      const res = await getOrderById(orderId);
      const order = res.data?.Data;
      if (!order) throw new Error("Order details were not returned");
      setSelectedOrder(order);
    } catch {
      setOrderError("حدث خطأ أثناء تحميل تفاصيل الطلب");
    } finally {
      setOrderLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!(await confirmDelete("هل أنت متأكد من حذف هذا الإشعار؟"))) return;

    setDeletingId(id);
    setError(null);
    try {
      await notificationsService.delete(id);
      setNotifications((prev) => prev.filter((notification) => notification._id !== id));
      showSuccess("تم حذف الإشعار بنجاح");
    } catch {
      const message = "حدث خطأ أثناء حذف الإشعار";
      setError(message);
      showError(message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleCloseOrderModal = () => {
    setOrderModalOpen(false);
    setSelectedOrder(null);
    setOrderError("");
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div dir="rtl" className="flex flex-col gap-6" style={{ fontFamily: "'Cairo', sans-serif" }}>

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2e4a]">الإشعارات</h1>
          <p className="text-sm text-[#7A9BBF] mt-1">
            متابعة إشعارات الطلبات وإرسال إشعارات للمستخدمين
          </p>
        </div>

        <button
          onClick={() => setSendModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#3F5E8C] hover:bg-[#2d4563] rounded-lg transition"
        >
          <SendIcon className="w-4 h-4" />
          إرسال إشعار جديد
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-4 p-5 bg-white rounded-xl border border-[#E8EFF8]">
          <div className="w-11 h-11 rounded-full bg-[#E8EFF8] flex items-center justify-center">
            <BellIcon className="w-5 h-5 text-[#3F5E8C]" />
          </div>
          <div>
            <p className="text-xs text-[#7A9BBF]">إجمالي الإشعارات</p>
            <p className="text-xl font-bold text-[#1a2e4a]">{notifications.length}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 p-5 bg-white rounded-xl border border-[#E8EFF8]">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full" />
            </div>
            <div>
              <p className="text-xs text-[#7A9BBF]">غير مقروءة</p>
              <p className="text-xl font-bold text-[#1a2e4a]">{unreadCount}</p>
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#3F5E8C] bg-[#E8EFF8] hover:bg-[#C8D8EE] rounded-lg transition"
            >
              <CheckIcon className="w-3.5 h-3.5" />
              تحديد الكل
            </button>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
          {error}
        </div>
      )}

      {/* Notifications List */}
      <div>
        <h2 className="text-sm font-bold text-[#1a2e4a] mb-3">إشعارات الطلبات</h2>

        {loading ? (
          <div className="flex items-center gap-3 py-12 text-[#7A9BBF] text-sm">
            <div className="w-5 h-5 border-2 border-[#C8D8EE] border-t-[#3F5E8C] rounded-full animate-spin" />
            جاري التحميل...
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-[#7A9BBF] bg-white rounded-xl border border-[#E8EFF8]">
            <BellIcon className="w-12 h-12 opacity-30" />
            <p className="text-sm">لا توجد إشعارات حتى الآن</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {notifications.map((n) => (
              <div
                key={n._id}
                className={`flex items-start gap-4 px-5 py-4 rounded-xl border transition ${
                  n.read ? "bg-white border-[#E8EFF8]" : "bg-[#F0F4FA] border-[#C8D8EE]"
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#E8EFF8] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <BellIcon className="w-5 h-5 text-[#3F5E8C]" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#1a2e4a]">{n.title}</p>
                    {!n.read && <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />}
                  </div>
                  <p className="text-sm text-[#7A9BBF] mt-0.5 leading-relaxed">{n.body}</p>

                  {n.order && (
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                      <span className="text-xs text-[#3F5E8C] bg-[#E8EFF8] px-2.5 py-1 rounded-lg font-semibold">
                        {n.order.status}
                      </span>
                      <span className="text-xs text-[#7A9BBF]">
                        💰 {n.order.totalPrice?.toLocaleString("ar-EG")} ل.س
                      </span>
                      <span className="text-xs text-[#7A9BBF]">📞 {n.order.phone}</span>
                      <span className="text-xs text-[#7A9BBF]">
                        {new Date(n.order.createdAt).toLocaleDateString("ar-EG")}
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-[#C8D8EE] mt-2">
                    {new Date(n.createdAt).toLocaleString("ar-EG")}
                  </p>
                </div>

                <div className="flex flex-shrink-0 items-center gap-2">
                  {!n.read && (
                    <button
                      onClick={() => handleMarkRead(n._id)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#3F5E8C] border border-[#C8D8EE] hover:bg-[#E8EFF8] rounded-lg transition"
                    >
                      تحديد كمقروء
                    </button>
                  )}
                  {n.order && (
                    <button
                      onClick={() => handleViewOrder(n)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#3F5E8C] bg-[#E8EFF8] hover:bg-[#C8D8EE] rounded-lg transition"
                    >
                      <ShowIcon className="w-4 h-4" />
                      عرض
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(n._id)}
                    disabled={deletingId === n._id}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="حذف الإشعار"
                  >
                    <DeleteIcon className="w-4 h-4" />
                    {deletingId === n._id ? "جارٍ الحذف..." : "حذف"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Send Push Modal */}
      <SendPushModal
        isOpen={sendModalOpen}
        onClose={() => setSendModalOpen(false)}
        onSent={() => fetchNotifications()}
      />
      <NotificationOrderModal
        isOpen={orderModalOpen}
        order={selectedOrder}
        loading={orderLoading}
        error={orderError}
        onClose={handleCloseOrderModal}
      />
    </div>
  );
};

export default Notifications;
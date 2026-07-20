import React, { useState, useEffect } from "react";
import { CloseIcon, BellIcon } from "../../../../shared/components/Icons";
import { notificationsService } from "../services/NotificationsService";

const SendPushModal = ({ isOpen, onClose, onSent }) => {
  const [mode, setMode] = useState("global"); // "global" | "user"
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && mode === "user" && users.length === 0) {
      fetchUsers();
    }
  }, [isOpen, mode]);

  const fetchUsers = async () => {
    setUsersLoading(true);
    try {
      const data = await notificationsService.getUsers();
      setUsers(data);
    } catch {
      setUsers([]);
    } finally {
      setUsersLoading(false);
    }
  };

  const resetForm = () => {
    setMode("global");
    setTitle("");
    setMessage("");
    setSelectedUser("");
    setSearch("");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.phone?.includes(search)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !message.trim()) {
      setError("العنوان والرسالة مطلوبين");
      return;
    }
    if (mode === "user" && !selectedUser) {
      setError("من فضلك اختر مستخدم");
      return;
    }

    setLoading(true);
    try {
      await notificationsService.sendPush({
        title,
        message,
        isGlobal: mode === "global",
        user: mode === "user" ? selectedUser : undefined,
      });
      onSent?.();
      handleClose();
    } catch (err) {
      setError(err?.response?.data?.Message || "حدث خطأ أثناء إرسال الإشعار");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={handleClose}>
      <div
        className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[#E8EFF8] flex items-center justify-center">
              <BellIcon className="w-5 h-5 text-[#3F5E8C]" />
            </div>
            <h2 className="text-lg font-bold text-[#1a2e4a]">إرسال إشعار جديد</h2>
          </div>
          <button onClick={handleClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition">
            <CloseIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>
          )}

          {/* اختيار نوع الإرسال */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F0F4FA] rounded-xl">
            <button
              type="button"
              onClick={() => setMode("global")}
              className={`py-2 rounded-lg text-sm font-semibold transition ${
                mode === "global" ? "bg-white text-[#3F5E8C] shadow" : "text-[#7A9BBF]"
              }`}
            >
              للجميع 📢
            </button>
            <button
              type="button"
              onClick={() => setMode("user")}
              className={`py-2 rounded-lg text-sm font-semibold transition ${
                mode === "user" ? "bg-white text-[#3F5E8C] shadow" : "text-[#7A9BBF]"
              }`}
            >
              لمستخدم محدد 👤
            </button>
          </div>

          {/* اختيار المستخدم */}
          {mode === "user" && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#1a2e4a]">اختر المستخدم</label>
              <input
                type="text"
                placeholder="ابحث بالاسم أو الرقم..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C]"
              />
              <div className="max-h-40 overflow-y-auto border border-[#C8D8EE] rounded-lg divide-y divide-[#F0F4FA]">
                {usersLoading ? (
                  <p className="text-center text-xs text-[#7A9BBF] py-4">جاري تحميل المستخدمين...</p>
                ) : filteredUsers.length === 0 ? (
                  <p className="text-center text-xs text-[#7A9BBF] py-4">لا يوجد مستخدمين</p>
                ) : (
                  filteredUsers.map((u) => (
                    <label
                      key={u._id}
                      className={`flex items-center gap-2 px-3 py-2.5 text-sm cursor-pointer hover:bg-[#F0F4FA] transition ${
                        selectedUser === u._id ? "bg-[#E8EFF8]" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="selectedUser"
                        checked={selectedUser === u._id}
                        onChange={() => setSelectedUser(u._id)}
                        className="w-4 h-4"
                      />
                      <div>
                        <p className="font-semibold text-[#1a2e4a]">{u.name || "بدون اسم"}</p>
                        {u.phone && <p className="text-xs text-[#7A9BBF]">{u.phone}</p>}
                      </div>
                    </label>
                  ))
                )}
              </div>
            </div>
          )}

          {/* العنوان */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">عنوان الإشعار</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="عرض جديد..."
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C]"
            />
          </div>

          {/* الرسالة */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">نص الرسالة</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              placeholder="تخفيضات تصل إلى 50%..."
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] resize-none"
            />
          </div>

          <div className="flex gap-2.5 mt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-[#3F5E8C] hover:bg-[#2d4563] disabled:opacity-60 rounded-lg transition"
            >
              {loading ? "جاري الإرسال..." : "إرسال الإشعار"}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 text-sm font-semibold text-[#3F5E8C] bg-[#E8EFF8] hover:bg-[#C8D8EE] rounded-lg transition"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SendPushModal;
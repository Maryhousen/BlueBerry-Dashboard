import { useState, useEffect, useRef } from "react";
import { getUsers } from "../../../Pages/Customers/services/UsersService";

const DiscountModal = ({ isOpen, onClose, onSubmit, loading }) => {
  const [form, setForm] = useState({
    code: "",
    discountPercentage: "",
    maxUsageLimit: "",
  });

  const [userSearch, setUserSearch]     = useState("");
  const [users, setUsers]               = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const debounceRef                     = useRef(null);
  const dropdownRef                     = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setForm({ code: "", discountPercentage: "", maxUsageLimit: "" });
      setSelectedUser(null);
      setUserSearch("");
      setUsers([]);
      setDropdownOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!dropdownOpen) return;
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setUsersLoading(true);
      try {
        const res = await getUsers(1, 15, userSearch);
        setUsers(res.data?.Data?.items ?? []);
      } catch {
        setUsers([]);
      } finally {
        setUsersLoading(false);
      }
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [userSearch, dropdownOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setDropdownOpen(false);
    setUserSearch("");
  };

  const handleClearUser = () => {
    setSelectedUser(null);
    setUserSearch("");
  };

  // ✅ بس بيجمع البيانات ويبعتها للـ parent
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      code:               form.code.toUpperCase(),
      discountPercentage: Number(form.discountPercentage),
      assignedUserId:     selectedUser?._id ?? undefined,
      maxUsageLimit:      form.maxUsageLimit ? Number(form.maxUsageLimit) : undefined,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold text-[#1a2e4a] mb-5">إضافة كود خصم جديد</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" dir="rtl">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">كود الخصم</label>
            <input name="code" value={form.code} onChange={handleChange} placeholder="WELCOME10" required
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition uppercase" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">نسبة الخصم (%)</label>
            <input name="discountPercentage" type="number" min="1" max="100" value={form.discountPercentage}
              onChange={handleChange} placeholder="10" required
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition" />
          </div>

          {/* User Selector */}
          <div className="flex flex-col gap-1.5" ref={dropdownRef}>
            <label className="text-sm font-semibold text-[#1a2e4a]">
              المستخدم <span className="text-[#7A9BBF] font-normal">(اختياري)</span>
            </label>

            {selectedUser ? (
              <div className="flex items-center gap-2.5 px-3 py-2 border border-[#3F5E8C] rounded-lg bg-[#E8EFF8]">
                <div className="w-7 h-7 rounded-full bg-[#3F5E8C] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {selectedUser.fullName?.[0] ?? "؟"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1a2e4a] truncate">{selectedUser.fullName}</p>
                  <p className="text-xs text-[#7A9BBF] truncate">{selectedUser.email}</p>
                </div>
                <button type="button" onClick={handleClearUser}
                  className="text-[#7A9BBF] hover:text-red-500 transition text-lg leading-none">×</button>
              </div>
            ) : (
              <input type="text" value={userSearch} onChange={(e) => setUserSearch(e.target.value)}
                onFocus={() => setDropdownOpen(true)} placeholder="ابحث باسم المستخدم أو البريد..."
                className="w-full px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition" />
            )}

            {dropdownOpen && !selectedUser && (
              <div className="border border-[#C8D8EE] rounded-lg overflow-hidden shadow-md max-h-48 overflow-y-auto">
                {usersLoading ? (
                  <p className="text-sm text-[#7A9BBF] text-center py-3">جاري التحميل...</p>
                ) : users.length === 0 ? (
                  <p className="text-sm text-[#7A9BBF] text-center py-3">لا يوجد مستخدمون</p>
                ) : (
                  users.map((user) => (
                    <button key={user._id} type="button" onClick={() => handleSelectUser(user)}
                      className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-[#E8EFF8] transition border-b border-[#E8EFF8] last:border-b-0 text-right">
                      <div className="w-7 h-7 rounded-full bg-[#3F5E8C] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {user.fullName?.[0] ?? "؟"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#1a2e4a] truncate">{user.fullName}</p>
                        <p className="text-xs text-[#7A9BBF] truncate">{user.email}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">
              الحد الأقصى للاستخدام <span className="text-[#7A9BBF] font-normal">(اختياري)</span>
            </label>
            <input name="maxUsageLimit" type="number" min="1" value={form.maxUsageLimit}
              onChange={handleChange} placeholder="3"
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition" />
          </div>

          <div className="flex justify-start gap-2.5 mt-2">
            <button type="submit" disabled={loading}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#3F5E8C] hover:bg-[#2d4563] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition">
              {loading ? "جاري الحفظ..." : "إضافة"}
            </button>
            <button type="button" onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-[#3F5E8C] bg-[#E8EFF8] hover:bg-[#C8D8EE] rounded-lg transition">
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DiscountModal;
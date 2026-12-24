import { DeleteIcon } from "../../../../shared/components/Icons";

const DiscountsTable = ({ discounts, onDelete }) => {
  if (!discounts || discounts.length === 0) {
    return (
      <div className="p-12 text-center text-[#7A9BBF] text-sm">
        لا توجد أكواد خصم حتى الآن
      </div>
    );
  }

  return (
    <div className="relative flex flex-col w-full bg-white border border-[#C8D8EE] shadow-[0_2px_12px_rgba(63,94,140,0.08)] rounded-xl overflow-hidden">
      <div className="overflow-auto">
        <table className="w-full table-auto text-right" dir="rtl">
          <thead>
            <tr className="bg-[#F0F4FA] border-b border-[#C8D8EE]">
              {["الكود", "نسبة الخصم", "الاستخدام", "المستخدم المخصص", "الحالة", "تاريخ الإنشاء", ""].map((h, i) => (
                <th key={i} className="px-5 py-3 text-xs font-semibold text-[#3F5E8C] uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {discounts.map((d, idx) => (
              <tr key={d._id ?? idx} className="border-b border-[#E8EFF8] hover:bg-[#F0F4FA] transition-colors">

                {/* Code */}
                <td className="px-5 py-4">
                  <span className="px-3 py-1 bg-[#E8EFF8] text-[#3F5E8C] rounded-lg text-sm font-bold tracking-widest">
                    {d.code}
                  </span>
                </td>

                {/* Percentage */}
                <td className="px-5 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-600">
                    {d.discountPercentage}%
                  </span>
                </td>

                {/* Usage */}
                <td className="px-5 py-4">
                  <p className="text-sm text-[#1a2e4a]">
                    {d.currentUsageCount ?? 0}
                    {d.maxUsageLimit ? ` / ${d.maxUsageLimit}` : ""}
                  </p>
                </td>

                {/* Assigned User */}
                <td className="px-5 py-4">
                  {d.assignedUsers?.length ? (
                    <div className="flex flex-wrap gap-1.5">
                      {d.assignedUsers.map((user) => (
                        <span key={user._id} className="rounded-lg bg-[#E8EFF8] px-2 py-1 text-xs font-semibold text-[#3F5E8C]">
                          {user.fullName}
                        </span>
                      ))}
                    </div>
                  ) : d.assignedUser ? (
                    <div>
                      <p className="text-sm font-semibold text-[#1a2e4a]">{d.assignedUser.fullName}</p>
                      <p className="text-xs text-[#7A9BBF]">{d.assignedUser.email}</p>
                      <p className="text-xs text-[#7A9BBF]">{d.assignedUser.phone}</p>
                    </div>
                  ) : (
                    <span className="rounded-lg bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-600">
                      عام للجميع
                    </span>
                  )}
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    d.isActive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"
                  }`}>
                    {d.isActive ? "مفعّل" : "غير مفعّل"}
                  </span>
                </td>

                {/* Created At */}
                <td className="px-5 py-4">
                  <p className="text-sm text-[#7A9BBF]">
                    {new Date(d.createdAt).toLocaleDateString("ar-EG")}
                  </p>
                </td>

                {/* Delete */}
                <td className="px-5 py-4">
                  <button
                    onClick={() => onDelete(d._id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition text-red-500"
                    title="حذف"
                  >
                    <DeleteIcon className="w-4 h-4" />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiscountsTable;
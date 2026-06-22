import ImagePreview from "../../../../shared/components/ImagePreview";
import { EditIcon, DeleteIcon } from "../../../../shared/components/Icons";

const BannersTable = ({ banners, onEdit, onDelete }) => {
  if (!banners || banners.length === 0) {
    return (
      <div className="p-12 text-center text-[#7A9BBF] text-sm">
        لا توجد بانرات حتى الآن
      </div>
    );
  }

  return (
    <div className="relative flex flex-col w-full bg-white border border-[#C8D8EE] shadow-[0_2px_12px_rgba(63,94,140,0.08)] rounded-xl overflow-hidden">
      <div className="overflow-auto">
        <table className="w-full table-auto text-right" dir="rtl">
          <thead>
            <tr className="bg-[#F0F4FA] border-b border-[#C8D8EE]">
              {["الصورة", "العنوان", "نوع الرابط", "الحالة", "الإجراءات"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold text-[#3F5E8C] uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {banners.map((banner, idx) => (
              <tr key={banner._id ?? idx} className="border-b border-[#E8EFF8] hover:bg-[#F0F4FA] transition-colors">
                {/* Image */}
                <td className="px-5 py-4">
                  <ImagePreview
                    src={banner.imageUrl}
                    alt={banner.title}
                    className="w-16 h-10 rounded-lg object-cover"
                  />
                </td>

                {/* Title */}
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-[#1a2e4a]">{banner.title}</p>
                </td>

                {/* Link Type */}
                <td className="px-5 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E8EFF8] text-[#3F5E8C]">
                    {banner.linkType || "—"}
                  </span>
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    banner.status === "Active"
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}>
                    {banner.status === "Active" ? "نشط" : "غير نشط"}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(banner)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition text-[#3F5E8C]"
                      title="تعديل"
                    >
                      <EditIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(banner._id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition text-red-500"
                      title="حذف"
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
    </div>
  );
};

export default BannersTable;
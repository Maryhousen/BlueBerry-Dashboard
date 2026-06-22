import React from "react";
import ImagePreview from "../../../../shared/components/ImagePreview";
import { EditIcon, DeleteIcon } from "../../../../shared/components/Icons";

const CategoriesTable = ({ categories, loading, onEdit, onDelete }) => {
  const list = Array.isArray(categories) ? categories : categories?.Data || [];

  const columns = [
    {
      key: "image",
      label: "الصورة",
      render: (row) =>
        row.image ? (
          <ImagePreview src={row.image} alt={row.name} className="w-10 h-10" />
        ) : (
          <span className="text-[#C8D8EE]">—</span>
        ),
    },
    {
      key: "name",
      label: "اسم التصنيف",
      render: (row) => (
        <p className="font-semibold text-[#1a2e4a]">{row.name}</p>
      ),
    },
    {
      key: "parent",
      label: "التصنيف الأب",
      render: (row) => (
        <p className="text-sm text-[#7A9BBF]">
          {row.parent ? row.parent?.name || row.parent : "—"}
        </p>
      ),
    },
    {
      key: "banner",
      label: "البانر",
      render: (row) =>
        row.banner ? (
          <div className="flex items-center gap-2">
            {row.banner.imageUrl && (
              <ImagePreview
                src={row.banner.imageUrl}
                alt={row.banner.title}
                className="w-8 h-8"
              />
            )}
            <div className="flex flex-col">
              <span className="text-xs font-medium text-[#1a2e4a]">
                {row.banner.title}
              </span>
              <span
                className={`text-[10px] ${
                  row.banner.isActive ? "text-green-600" : "text-red-500"
                }`}
              >
                {row.banner.isActive ? "نشط" : "غير نشط"}
              </span>
              {row.banner.link?.length > 0 && (
                <span className="text-[10px] text-[#7A9BBF] mt-0.5">
                  {row.banner.linkType === "Product" ? "منتجات: " : "تصنيفات: "}
                  {row.banner.link
                    .map((item) => (typeof item === "string" ? item : item?.name))
                    .filter(Boolean)
                    .join(", ")}
                </span>
              )}
            </div>
          </div>
        ) : (
          <span className="text-[#C8D8EE]">—</span>
        ),
    },
    {
      key: "colors",
      label: "الألوان",
      render: (row) => (
        <div className="flex items-center gap-1.5">
          {row.color_1 && (
            <span
              className="w-5 h-5 rounded-full border border-[#C8D8EE]"
              style={{ backgroundColor: row.color_1 }}
              title={row.color_1}
            />
          )}
          {row.color_2 && (
            <span
              className="w-5 h-5 rounded-full border border-[#C8D8EE]"
              style={{ backgroundColor: row.color_2 }}
              title={row.color_2}
            />
          )}
        </div>
      ),
    },
    {
      key: "status",
      label: "الحالة",
      render: (row) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
            row.isActive
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {row.isActive ? "نشط" : "غير نشط"}
        </span>
      ),
    },
    {
      key: "actions",
      label: "الإجراءات",
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(row)}
            className="p-2 hover:bg-blue-100 rounded-lg transition text-[#3F5E8C]"
            title="تعديل"
          >
            <EditIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(row._id, row.name)}
            className="p-2 hover:bg-red-100 rounded-lg transition text-red-500"
            title="حذف"
          >
            <DeleteIcon className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="p-12 text-center text-[#7A9BBF]">جاري التحميل...</div>
    );
  }

  return (
    <div
      dir="rtl"
      className="relative flex flex-col w-full bg-white border border-[#C8D8EE] shadow-[0_2px_12px_rgba(63,94,140,0.08)] rounded-xl overflow-hidden"
    >
      {/* Header */}
      <div className="w-full flex justify-between items-center px-5 py-4 border-b border-[#C8D8EE] bg-white">
        <div>
          <h3 className="text-lg font-bold text-[#1a2e4a]">التصنيفات</h3>
          <p className="text-sm text-[#7A9BBF] mt-0.5">
            إجمالي التصنيفات: {list.length}
          </p>
        </div>
      </div>

      {/* Empty State */}
      {list.length === 0 ? (
        <div className="p-12 text-center text-[#7A9BBF] text-sm">
          لا توجد تصنيفات
        </div>
      ) : (
        <div className="overflow-auto">
          <table className="w-full table-auto text-right">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className="px-5 py-3 border-b border-[#C8D8EE] bg-[#F0F4FA] text-right"
                  >
                    <p className="text-xs font-semibold text-[#3F5E8C] uppercase tracking-wide">
                      {col.label}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {list.map((row, idx) => (
                <tr
                  key={row._id || idx}
                  className="border-b border-[#E8EFF8] hover:bg-[#F0F4FA] transition-colors"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-4">
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CategoriesTable;
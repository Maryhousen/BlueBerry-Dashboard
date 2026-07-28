import React, { useRef, useState } from "react";
import ImagePreview from "../../../../shared/components/ImagePreview";
import {
  EditIcon,
  DeleteIcon,
  StarIcon,
  CheckCircleIcon,
  ShowIcon,
} from "../../../../shared/components/Icons";

const ProductsTable = ({
  products,
  loading,
  onEdit,
  onDelete,
  onToggleFeatured,
  onPageChange,
  pagination,
  onSearch,
  onView,
}) => {

  const [searchInput, setSearchInput] = useState("");
const debounceRef = useRef(null);

const triggerSearch = (value) => {
  onSearch(value);
};

const handleSearchChange = (e) => {
  const value = e.target.value;
  setSearchInput(value);

  // debounce اختياري: يبحث تلقائي بعد وقفة كتابة
  if (debounceRef.current) clearTimeout(debounceRef.current);
  debounceRef.current = setTimeout(() => {
    triggerSearch(value);
  }, 500);
};

const handleSearchKeyDown = (e) => {
  if (e.key === "Enter") {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    triggerSearch(searchInput);
  }
};

const handleSearchClick = () => {
  if (debounceRef.current) clearTimeout(debounceRef.current);
  triggerSearch(searchInput);
};

  const columns = [
    {
      key: "image",
      label: "الصورة",
      render: (row) => (
        <ImagePreview
          src={row.images?.[0]}
          alt={row.name}
          className="w-10 h-10"
        />
      ),
    },
    {
      key: "name",
      label: "اسم المنتج",
      render: (row) => (
        <div>
          <p className="font-semibold text-[#1a2e4a]">{row.name}</p>
          <p className="text-xs text-[#7A9BBF]">{row.category?.name}</p>
        </div>
      ),
    },
    {
      key: "price",
      label: "السعر",
      render: (row) => (
        <div>
          <p className="font-bold text-[#1a2e4a]">{row.price} ليرة </p>
          {row.offerPrice && (
            <p className="text-xs text-red-500 line-through">
              {row.offerPrice} ليرة 
            </p>
          )}
        </div>
      ),
    },
    {
      key: "status",
      label: "الحالة",
      render: (row) => (
        <div className="flex gap-1">
          {row.isActive && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
              <CheckCircleIcon className="w-3 h-3" />
              نشط
            </span>
          )}
          {row.isMostRequested && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
              <StarIcon className="w-3 h-3" />
              مميز
            </span>
          )}
        </div>
      ),
    },
   {
      key: "actions",
      label: "الإجراءات",
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => onView(row)}
            className="p-2 hover:bg-blue-50 rounded-lg transition text-[#3F5E8C]"
            title="عرض التفاصيل"
          >
            <ShowIcon className="w-4 h-4" />
          </button>

          <button
            onClick={() => onEdit(row)}
            className="p-2 hover:bg-blue-100 rounded-lg transition text-[#3F5E8C]"
            title="تعديل"
          >
            <EditIcon className="w-4 h-4" />
          </button>

          <button
            onClick={() => onToggleFeatured(row._id, !row.isMostRequested)}
            className={`p-2 rounded-lg transition ${
              row.isMostRequested
                ? "bg-yellow-100 text-yellow-600"
                : "hover:bg-gray-100 text-gray-400"
            }`}
            title={row.isMostRequested ? "إزالة من المميز" : "إضافة للمميز"}
          >
            <StarIcon className="w-4 h-4" filled={row.isMostRequested} />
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
      <div className="w-full flex justify-between flex-wrap items-center px-5 py-4 border-b border-[#C8D8EE] bg-white">
        <div>
          <h3 className="text-lg font-bold text-[#1a2e4a]">المنتجات</h3>
          <p className="text-sm text-[#7A9BBF] mt-0.5">
            إجمالي المنتجات: {pagination.total}
          </p>
        </div>

        {onSearch && (
          <div className="relative w-full max-w-xs flex gap-2">
            <div className="relative flex-1">
              <input
                value={searchInput}
                onChange={handleSearchChange}
                onKeyDown={handleSearchKeyDown}
                placeholder="ابحث عن منتج..."
                dir="rtl"
                className="
                  w-full pr-10 pl-4 h-10 text-sm
                  bg-[#F0F4FA] border border-[#C8D8EE] rounded-xl
                  text-[#1a2e4a] placeholder-[#7A9BBF]
                  focus:outline-none focus:border-[#3F5E8C]
                  transition-colors
                "
              />
              <span className="absolute right-3 top-2.5 text-[#7A9BBF]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
            </div>

            <button
              onClick={handleSearchClick}
              className="px-4 h-10 bg-[#3F5E8C] text-white rounded-xl text-sm font-semibold hover:bg-[#2d4563] transition"
            >
              بحث
            </button>
          </div>
        )}


      </div>

      {/* Empty State */}
      {!products || products.length === 0 ? (
        <div className="p-12 text-center text-[#7A9BBF] text-sm">
          لا توجد منتجات
        </div>
      ) : (
        <>
          {/* Table */}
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
                {products.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-[#E8EFF8] hover:bg-[#F0F4FA] transition-colors"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-5 py-4">
                        {col.render ? (
                          col.render(row)
                        ) : (
                          <p className="text-sm text-[#1a2e4a]">
                            {row[col.key]}
                          </p>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.pages.length > 1 && (
            <div className="flex justify-between items-center px-5 py-3 border-t border-[#C8D8EE] bg-white">
              <p className="text-sm text-[#7A9BBF]">
                عرض{" "}
                <span className="font-bold text-[#3F5E8C]">
                  {pagination.from}–{pagination.to}
                </span>{" "}
                من {pagination.total}
              </p>

              <div className="flex gap-1">
                <button
                  onClick={() => onPageChange(pagination.current - 1)}
                  disabled={pagination.current === 1}
                  className="px-3 py-1.5 text-sm text-[#3F5E8C] border border-[#C8D8EE] rounded-lg hover:bg-[#E8EFF8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  السابق
                </button>

                {pagination.pages.map((p) => (
                  <button
                    key={p}
                    onClick={() => onPageChange(p)}
                    className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                      p === pagination.current
                        ? "bg-[#3F5E8C] text-white border-[#3F5E8C] font-bold"
                        : "text-[#3F5E8C] border-[#C8D8EE] hover:bg-[#E8EFF8]"
                    }`}
                  >
                    {p}
                  </button>
                ))}

                <button
                  onClick={() => onPageChange(pagination.current + 1)}
                  disabled={pagination.current === pagination.pages.length}
                  className="px-3 py-1.5 text-sm text-[#3F5E8C] border border-[#C8D8EE] rounded-lg hover:bg-[#E8EFF8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  التالي
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductsTable;
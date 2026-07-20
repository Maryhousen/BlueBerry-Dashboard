import React from "react";
import { CloseIcon } from "../../../../shared/components/Icons";

const ProductViewModal = ({ isOpen, onClose, product, loading }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        {/* Header */}
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-[#C8D8EE] bg-white z-10">
          <h2 className="text-xl font-bold text-[#1a2e4a]">تفاصيل المنتج</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <CloseIcon className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {loading ? (
            <div className="text-center text-[#7A9BBF] py-12">جاري التحميل...</div>
          ) : !product ? (
            <div className="text-center text-[#7A9BBF] py-12">لا توجد بيانات</div>
          ) : (
            <>
              {/* الصور */}
              <div className="flex gap-3 flex-wrap">
                {product.images?.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${product.name}-${i}`}
                    className="w-28 h-28 object-cover rounded-lg border border-[#C8D8EE]"
                  />
                ))}
              </div>

              {/* الاسم والحالة */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-[#1a2e4a]">{product.name}</h3>
                  <p className="text-sm text-[#7A9BBF] mt-1">{product.category?.name}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}>
                    {product.isActive ? "نشط" : "غير نشط"}
                  </span>
                  {product.isMostRequested && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                      الأكثر طلباً
                    </span>
                  )}
                </div>
              </div>

              {/* الوصف */}
              <div>
                <h4 className="text-sm font-semibold text-[#1a2e4a] mb-1">الوصف</h4>
                <p className="text-sm text-gray-600">{product.details}</p>
              </div>

              {/* السعر والعرض */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#F0F4FA] rounded-lg">
                  <p className="text-xs text-[#7A9BBF] mb-1">السعر الأساسي</p>
                  <p className="text-lg font-bold text-[#1a2e4a]">{product.price} ج.م</p>
                </div>
                {product.offerPrice ? (
                  <div className="p-4 bg-[#FFF4E5] rounded-lg">
                    <p className="text-xs text-[#B58900] mb-1">
                      سعر العرض (حتى {product.offerEndDate ? new Date(product.offerEndDate).toLocaleDateString("ar-EG") : "-"})
                    </p>
                    <p className="text-lg font-bold text-[#B58900]">{product.offerPrice} ج.م</p>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-center text-sm text-gray-400">
                    لا يوجد عرض حالي
                  </div>
                )}
              </div>

              {/* الأحجام */}
              {product.sizes?.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-[#1a2e4a] mb-2">الأحجام المتاحة</h4>
                  <div className="flex gap-3 flex-wrap">
                    {product.sizes.map((s, i) => (
                      <div key={i} className="px-4 py-2 border border-[#C8D8EE] rounded-lg text-sm">
                        حجم {s.size} — {s.price} ج.م
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* بيانات إضافية */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#C8D8EE] text-xs text-[#7A9BBF]">
                <p>تاريخ الإضافة: {new Date(product.createdAt).toLocaleDateString("ar-EG")}</p>
                <p>آخر تحديث: {new Date(product.updatedAt).toLocaleDateString("ar-EG")}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductViewModal;
import React, { useState, useEffect } from "react";
import { CloseIcon } from "../../../../shared/components/Icons";

const ProductModal = ({
  isOpen,
  product,
  categories,
  onClose,
  onSave,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    details: "",
    price: "",
    offerPrice: "",
    offerEndDate: "",
    category: "",
    isActive: true,
    isMostRequested: false,
    images: [],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
  if (product) {
    setFormData({
      ...product,
      category: typeof product.category === "object"
        ? product.category?._id || ""
        : product.category || "",
      images: product.images?.length ? product.images : [""],
    });
    } else {
      resetForm();
    }
  }, [product, isOpen]);

  const resetForm = () => {
    setFormData({
      name: "",
      details: "",
      price: "",
      offerPrice: "",
      offerEndDate: "",
      category: "",
      isActive: true,
      isMostRequested: false,
      images: [""],
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "اسم المنتج مطلوب";
    if (!formData.price) newErrors.price = "السعر مطلوب";
    if (!formData.category) newErrors.category = "الفئة مطلوبة";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // تعديل رابط صورة موجود
  const handleImageUrlChange = (index, value) => {
    setFormData((prev) => {
      const updated = [...prev.images];
      updated[index] = value;
      return { ...prev, images: updated };
    });
  };

  // إضافة حقل رابط جديد
  const handleAddImageField = () => {
    setFormData((prev) => ({ ...prev, images: [...prev.images, ""] }));
  };

  // حذف حقل رابط
  const handleRemoveImageField = (index) => {
    setFormData((prev) => {
      const updated = prev.images.filter((_, i) => i !== index);
      return { ...prev, images: updated.length ? updated : [""] };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // نشيل أي روابط فاضية قبل البعت
      const payload = {
        ...formData,
        images: formData.images.filter((url) => url.trim() !== ""),
      };
      await onSave(payload);
      resetForm();
      onClose();
    } catch (err) {
      setErrors({ submit: err.message });
    }
  };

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
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-[#C8D8EE] bg-white">
          <h2 className="text-xl font-bold text-[#1a2e4a]">
            {product ? "تعديل المنتج" : "إضافة منتج جديد"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <CloseIcon className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {errors.submit && (
            <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {errors.submit}
            </div>
          )}

          {/* الصور — روابط نصية متعددة */}
          <div>
            <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
              روابط صور المنتج
            </label>

            <div className="space-y-3">
              {formData.images.map((url, index) => (
                <div key={index} className="flex items-start gap-3">
                  {url && (
                    <img
                      src={url}
                      alt={`preview-${index}`}
                      className="w-16 h-16 object-cover rounded-lg border border-[#C8D8EE] shrink-0"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  )}

                  <div className="flex-1">
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => handleImageUrlChange(index, e.target.value)}
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-4 py-3 border border-[#C8D8EE] rounded-lg focus:outline-none focus:border-[#3F5E8C]"
                    />
                  </div>

                  {formData.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveImageField(index)}
                      className="px-3 py-3 text-red-500 hover:bg-red-50 rounded-lg transition shrink-0"
                      title="حذف الرابط"
                    >
                      حذف
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddImageField}
              className="mt-3 px-4 py-2 text-sm font-semibold text-[#3F5E8C] bg-[#E8EFF8] hover:bg-[#C8D8EE] rounded-lg transition"
            >
              + إضافة رابط صورة آخر
            </button>
          </div>

          {/* الاسم */}
          <div>
            <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
              اسم المنتج
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                errors.name
                  ? "border-red-500 focus:border-red-500"
                  : "border-[#C8D8EE] focus:border-[#3F5E8C]"
              }`}
              placeholder="أدخل اسم المنتج"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* الوصف */}
          <div>
            <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
              الوصف
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 border border-[#C8D8EE] rounded-lg focus:outline-none focus:border-[#3F5E8C]"
              placeholder="أدخل وصف المنتج"
            />
          </div>

          {/* السعر والفئة */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                السعر
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                  errors.price
                    ? "border-red-500 focus:border-red-500"
                    : "border-[#C8D8EE] focus:border-[#3F5E8C]"
                }`}
                placeholder="0.00"
              />
              {errors.price && (
                <p className="text-red-500 text-sm mt-1">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                الفئة
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                  errors.category
                    ? "border-red-500 focus:border-red-500"
                    : "border-[#C8D8EE] focus:border-[#3F5E8C]"
                }`}
              >
                <option value="">اختر الفئة</option>
                {categories?.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="text-red-500 text-sm mt-1">{errors.category}</p>
              )}
            </div>
          </div>

          {/* سعر العرض */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                سعر العرض
              </label>
              <input
                type="number"
                name="offerPrice"
                value={formData.offerPrice}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#C8D8EE] rounded-lg focus:outline-none focus:border-[#3F5E8C]"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                نهاية العرض
              </label>
              <input
                type="date"
                name="offerEndDate"
                value={formData.offerEndDate}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#C8D8EE] rounded-lg focus:outline-none focus:border-[#3F5E8C]"
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span className="text-sm text-[#1a2e4a] font-semibold">
                نشط
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="isMostRequested"
                checked={formData.isMostRequested}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span className="text-sm text-[#1a2e4a] font-semibold">
                مميز (الأكثر طلباً)
              </span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-6 border-t border-[#C8D8EE]">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-[#C8D8EE] rounded-lg text-[#3F5E8C] font-semibold hover:bg-[#F0F4FA] transition"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-3 bg-[#3F5E8C] text-white rounded-lg font-semibold hover:bg-[#2d4563] disabled:opacity-50 transition"
            >
              {loading ? "جاري الحفظ..." : product ? "تحديث" : "إضافة"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
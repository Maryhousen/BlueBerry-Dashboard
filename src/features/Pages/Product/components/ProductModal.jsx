import React, { useState, useEffect } from "react";
import { CloseIcon } from "../../../../shared/components/Icons";

const getInitialFormData = (product) => ({
  name: product?.name || "",
  details: product?.details || "",
  price: product?.price ?? "",
  offerPrice: product?.offerPrice ?? "",
  offerEndDate: product?.offerEndDate ? product.offerEndDate.split("T")[0] : "",
  category: typeof product?.category === "object"
    ? product.category?._id || ""
    : product?.category || "",
  isActive: product?.isActive ?? true,
  isMostRequested: product?.isMostRequested ?? false,
  sizes: product?.sizes?.length ? product.sizes : [],
  images: [],
});

const ProductModal = ({
  isOpen,
  product,
  categories,
  onClose,
  onSave,
  loading = false,
}) => {
  const [formData, setFormData] = useState(() => getInitialFormData(product));

  const [existingImages, setExistingImages] = useState(() => product?.images || []);
  const [newImagePreviews, setNewImagePreviews] = useState([]);
  const [errors, setErrors] = useState({});
  const [generalErrors, setGeneralErrors] = useState([]);

  const resetForm = () => {
    setFormData(getInitialFormData(null));
    setExistingImages([]);
    setNewImagePreviews([]);
    setErrors({});
    setGeneralErrors([]);
  };

  useEffect(() => () => {
    newImagePreviews.forEach((src) => URL.revokeObjectURL(src));
  }, [newImagePreviews]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "اسم المنتج مطلوب";
    if (!formData.price) newErrors.price = "السعر مطلوب";
    if (!formData.category) newErrors.category = "الفئة مطلوبة";
    formData.sizes.forEach((size, index) => {
      if (!size.size?.trim()) {
        newErrors[`sizes_${index}`] = "اسم الحجم مطلوب";
      } else if (size.price === "" || size.price === null || size.price === undefined) {
        newErrors[`sizes_${index}`] = "سعر الحجم مطلوب";
      }
    });
    if (existingImages.length + formData.images.length === 0) {
      newErrors.images = "يجب الإبقاء على صورة واحدة على الأقل";
    }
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

  const handleFilesChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({ ...prev, images: files }));
    setNewImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleAddSize = () => {
    setFormData((prev) => ({
      ...prev,
      sizes: [...prev.sizes, { size: "", price: "" }],
    }));
  };

  const handleSizeChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.sizes];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, sizes: updated };
    });
  };

  const handleRemoveSize = (index) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((_, i) => i !== index),
    }));
  };

  const handleApiErrors = (err) => {
    const apiErrors = err?.response?.data?.Data;

    if (Array.isArray(apiErrors) && apiErrors.length > 0) {
      const fieldErrors = {};
      const otherMessages = [];

      apiErrors.forEach(({ field, message }) => {
        if (field?.startsWith("sizes.")) {
          const index = field.split(".")[1];
          fieldErrors[`sizes_${index}`] = message;
        } else if (field && field in formData) {
          fieldErrors[field] = message;
        } else {
          otherMessages.push(message);
        }
      });

      setErrors((prev) => ({ ...prev, ...fieldErrors }));
      setGeneralErrors(otherMessages);
    } else {
      const fallbackMessage =
        err?.response?.data?.Message || err?.message || "حدث خطأ أثناء الحفظ";
      setGeneralErrors([fallbackMessage]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setGeneralErrors([]);

    try {
      await onSave({
        ...formData,
        sizes: formData.sizes.map((size) => ({
          ...size,
          size: size.size.trim(),
        })),
        imagesToKeep: existingImages,
      });
      resetForm();
      onClose();
    } catch (err) {
      handleApiErrors(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-[#C8D8EE] bg-white">
          <h2 className="text-xl font-bold text-[#1a2e4a]">
            {product ? "تعديل المنتج" : "إضافة منتج جديد"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <CloseIcon className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {generalErrors.length > 0 && (
            <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm space-y-1">
              {generalErrors.map((msg, i) => <p key={i}>{msg}</p>)}
            </div>
          )}

          {/* الصور */}
          <div>
            <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">صور المنتج</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFilesChange}
              className="w-full px-4 py-3 border border-[#C8D8EE] rounded-lg focus:outline-none focus:border-[#3F5E8C]"
            />
            {existingImages.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3">
                {existingImages.map((src) => (
                  <div key={src} className="relative">
                    <img src={src} alt="صورة المنتج الحالية" className="w-16 h-16 object-cover rounded-lg border border-[#C8D8EE]" />
                    <button
                      type="button"
                      onClick={() => setExistingImages((prev) => prev.filter((image) => image !== src))}
                      className="absolute -top-2 -left-2 rounded-full bg-red-600 px-2 py-1 text-xs text-white"
                      aria-label="حذف الصورة القديمة"
                    >
                      حذف
                    </button>
                  </div>
                ))}
              </div>
            )}
            {newImagePreviews.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3">
                {newImagePreviews.map((src, i) => (
                  <img key={`${src}-${i}`} src={src} alt="معاينة صورة جديدة" className="w-16 h-16 object-cover rounded-lg border border-[#C8D8EE]" />
                ))}
              </div>
            )}
            {errors.images && <p className="text-red-500 text-sm mt-1">{errors.images}</p>}
            {product && (
              <p className="text-xs text-[#7A9BBF] mt-1">
                * احذف الصور القديمة التي لا تريدها، ويمكنك إضافة صور جديدة
              </p>
            )}
          </div>

          {/* الاسم */}
          <div>
            <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">اسم المنتج</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                errors.name ? "border-red-500 focus:border-red-500" : "border-[#C8D8EE] focus:border-[#3F5E8C]"
              }`}
              placeholder="أدخل اسم المنتج"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* الوصف */}
          <div>
            <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">الوصف</label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              rows="4"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                errors.details ? "border-red-500 focus:border-red-500" : "border-[#C8D8EE] focus:border-[#3F5E8C]"
              }`}
              placeholder="أدخل وصف المنتج"
            />
            {errors.details && <p className="text-red-500 text-sm mt-1">{errors.details}</p>}
          </div>

          {/* السعر والفئة */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">السعر</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                  errors.price ? "border-red-500 focus:border-red-500" : "border-[#C8D8EE] focus:border-[#3F5E8C]"
                }`}
                placeholder="0.00"
              />
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">الفئة</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                  errors.category ? "border-red-500 focus:border-red-500" : "border-[#C8D8EE] focus:border-[#3F5E8C]"
                }`}
              >
                <option value="">اختر الفئة</option>
                {categories?.map((cat) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
            </div>
          </div>

          {/* سعر العرض وتاريخه */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">سعر العرض</label>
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
              <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">نهاية العرض</label>
              <input
                type="date"
                name="offerEndDate"
                value={formData.offerEndDate}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#C8D8EE] rounded-lg focus:outline-none focus:border-[#3F5E8C]"
              />
            </div>
          </div>

          {/* الأحجام والأسعار */}
          <div>
            <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
              أحجام وأسعار إضافية (اختياري)
            </label>
            <div className="space-y-2">
              {formData.sizes.map((s, i) => (
                <div key={i}>
                  <div className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={s.size}
                      onChange={(e) => handleSizeChange(i, "size", e.target.value)}
                      className={`w-1/3 px-3 py-2 border rounded-lg text-sm ${
                        errors[`sizes_${i}`] ? "border-red-500" : "border-[#C8D8EE]"
                      }`}
                      placeholder="الحجم (مثال: متوسط)"
                    />
                    <input
                      type="number"
                      placeholder="السعر"
                      value={s.price}
                      onChange={(e) => handleSizeChange(i, "price", e.target.value)}
                      className="w-1/3 px-3 py-2 border border-[#C8D8EE] rounded-lg text-sm"
                    />
                    <button type="button" onClick={() => handleRemoveSize(i)} className="text-red-500 text-sm px-2">
                      حذف
                    </button>
                  </div>
                  {errors[`sizes_${i}`] && (
                    <p className="text-red-500 text-xs mt-1">{errors[`sizes_${i}`]}</p>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleAddSize}
              className="mt-2 px-4 py-2 text-sm font-semibold text-[#3F5E8C] bg-[#E8EFF8] hover:bg-[#C8D8EE] rounded-lg transition"
            >
              + إضافة حجم
            </button>
          </div>

          {/* Checkboxes */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="w-4 h-4" />
              <span className="text-sm text-[#1a2e4a] font-semibold">نشط</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="isMostRequested" checked={formData.isMostRequested} onChange={handleChange} className="w-4 h-4" />
              <span className="text-sm text-[#1a2e4a] font-semibold">مميز (الأكثر طلباً)</span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-6 border-t border-[#C8D8EE]">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-3 border border-[#C8D8EE] rounded-lg text-[#3F5E8C] font-semibold hover:bg-[#F0F4FA] transition">
              إلغاء
            </button>
            <button type="submit" disabled={loading} className="flex-1 px-4 py-3 bg-[#3F5E8C] text-white rounded-lg font-semibold hover:bg-[#2d4563] disabled:opacity-50 transition">
              {loading ? "جاري الحفظ..." : product ? "تحديث" : "إضافة"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
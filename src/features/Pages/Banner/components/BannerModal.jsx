import { useState, useEffect } from "react";
import { useCategories } from "../../Categories/hooks/UseCategories";
import { useProducts } from "../../Product/hooks/UseProducts";

const LINK_TYPES = ["Product", "Category", "None"];

const BannerModal = ({ isOpen, onClose, onSubmit, banner, loading }) => {
  const [form, setForm] = useState({
    title:    "",
    link:     [],
    linkType: "None",
  });

  const [imageFile, setImageFile] = useState(null);     // الملف الفعلي اللي هيتبعت
  const [imagePreview, setImagePreview] = useState(""); // الرابط اللي بيتعرض في الـ preview

  const { categories, loading: categoriesLoading } = useCategories();
  const { products, loading: productsLoading, fetchProducts } = useProducts();

  useEffect(() => {
    if (banner) {
      setForm({
        title:    banner.title    || "",
        link:     banner.link     || [],
        linkType: banner.linkType || "None",
      });
      setImagePreview(banner.imageUrl || "");
      setImageFile(null);
    } else {
      setForm({ title: "", link: [], linkType: "None" });
      setImagePreview("");
      setImageFile(null);
    }
  }, [banner, isOpen]);

  // تنظيف الـ object URL لما الكومبوننت يتقفل أو الصورة تتغير، عشان نتجنب memory leak
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  useEffect(() => {
    if (form.linkType === "Product") {
      fetchProducts({ limit: 50 });
    }
  }, [form.linkType, fetchProducts]);

  const options =
    form.linkType === "Category" ? categories :
    form.linkType === "Product"  ? products   :
    [];

  const optionsLoading =
    form.linkType === "Category" ? categoriesLoading :
    form.linkType === "Product"  ? productsLoading   :
    false;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // تنظيف الـ preview القديم لو كان blob
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleLinkTypeChange = (e) => {
    setForm((prev) => ({ ...prev, linkType: e.target.value, link: [] }));
  };

  const handleLinkSelect = (e) => {
    const id = e.target.value;
    setForm((prev) => ({ ...prev, link: id ? [id] : [] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);

    if (form.linkType !== "None") {
      formData.append("linkType", form.linkType);
      if (form.link?.[0]) {
        formData.append("link", form.link[0]);
      }
    }

    // بنبعت الملف بس لو المستخدم اختار صورة جديدة فعلاً
    // (في حالة التعديل من غير تغيير الصورة، مش هنبعت حاجة والباك إند هيسيب القديمة)
    if (imageFile) {
      formData.append("image", imageFile);
    }

    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold text-[#1a2e4a] mb-5">
          {banner ? "تعديل البانر" : "إضافة بانر جديد"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" dir="rtl">
          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">العنوان</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="عرض الصيف..."
              required
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition"
            />
          </div>

          {/* Image Upload */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">صورة البانر</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required={!banner} // مطلوبة في الإضافة، اختيارية في التعديل
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition bg-white file:mr-2 file:px-3 file:py-1.5 file:rounded-md file:border-0 file:bg-[#3F5E8C] file:text-white file:text-sm file:font-semibold file:cursor-pointer"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="preview"
                className="mt-1 w-full h-28 object-cover rounded-lg border border-[#C8D8EE]"
              />
            )}
          </div>

          {/* Link Type */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">نوع الرابط</label>
            <select
              name="linkType"
              value={form.linkType}
              onChange={handleLinkTypeChange}
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] transition bg-white"
            >
              {LINK_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* Link Select */}
          {form.linkType !== "None" && (
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-[#1a2e4a]">
                {form.linkType === "Product" ? "اختر المنتج" : "اختر التصنيف"}
              </label>
              <select
                value={form.link?.[0] || ""}
                onChange={handleLinkSelect}
                disabled={optionsLoading}
                className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] transition bg-white"
              >
                <option value="">
                  {optionsLoading ? "جاري التحميل..." : "-- اختر --"}
                </option>
                {options.map((opt) => (
                  <option key={opt._id} value={opt._id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-start gap-2.5 mt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#3F5E8C] hover:bg-[#2d4563] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition"
            >
              {loading ? "جاري الحفظ..." : banner ? "تحديث" : "إضافة"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-[#3F5E8C] bg-[#E8EFF8] hover:bg-[#C8D8EE] rounded-lg transition"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BannerModal;
import { useState, useEffect } from "react";
import { useCategories } from "../../Categories/hooks/UseCategories";
import { useProducts } from "../../Product/hooks/UseProducts";

const LINK_TYPES = ["Product", "Category", "None"];
const STATUSES   = ["Active", "Inactive"];

const BannerModal = ({ isOpen, onClose, onSubmit, banner, loading }) => {
  const [form, setForm] = useState({
    title:    "",
    imageUrl: "",
    link:     [],
    linkType: "None",
    status:   "Active",
  });

  // الهوكس بتجيب الداتا
  const { categories, loading: categoriesLoading } = useCategories();
  const { products, loading: productsLoading, fetchProducts } = useProducts();

  useEffect(() => {
    if (banner) {
      setForm({
        title:    banner.title    || "",
        imageUrl: banner.imageUrl || "",
        link:     banner.link     || [],
        linkType: banner.linkType || "None",
        status:   banner.status   || "Active",
      });
    } else {
      setForm({ title: "", imageUrl: "", link: [], linkType: "None", status: "Active" });
    }
  }, [banner, isOpen]);

  // useProducts ملوش auto-fetch، فلازم نناديها بنفسنا لما linkType يبقى Product
  // limit: 50 لأن السيرفر بيرفض أي limit أكبر من 50
  useEffect(() => {
    if (form.linkType === "Product") {
      fetchProducts({ limit: 50 });
    }
  }, [form.linkType, fetchProducts]);

  // نحدد مصدر الخيارات حسب linkType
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

  // لما الـ linkType يتغير، نفضي الـ link القديم عشان منبعتش ID غلط من نوع مختلف
  const handleLinkTypeChange = (e) => {
    setForm((prev) => ({ ...prev, linkType: e.target.value, link: [] }));
  };

  const handleLinkSelect = (e) => {
    const id = e.target.value;
    setForm((prev) => ({ ...prev, link: id ? [id] : [] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form };
    // لو linkType = None متبعتش link
    if (payload.linkType === "None") { payload.link = []; delete payload.linkType; }
    onSubmit(payload);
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

          {/* Image URL */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">رابط الصورة</label>
            <input
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://..."
              required
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition"
            />
            {form.imageUrl && (
              <img src={form.imageUrl} alt="preview" className="mt-1 w-full h-28 object-cover rounded-lg border border-[#C8D8EE]" />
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

          {/* Link Select — dropdown بالاسم بدل كتابة ID */}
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

          {/* Status */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">الحالة</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] transition bg-white"
            >
              {STATUSES.map((s) => <option key={s} value={s}>{s === "Active" ? "نشط" : "غير نشط"}</option>)}
            </select>
          </div>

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
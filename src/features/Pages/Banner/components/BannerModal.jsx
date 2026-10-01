import { useState, useEffect } from "react";
import { useCategories } from "../../Categories/hooks/UseCategories";
import { useProducts } from "../../Product/hooks/UseProducts";

const LINK_TYPES = ["Product", "Category", "None"];

const BannerModal = ({
  isOpen,
  onClose,
  onSubmit,
  banner,
  loading,
}) => {
  const [form, setForm] = useState({
    title: "",
    link: [],
    linkType: "None",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const {
    categories,
    loading: categoriesLoading,
  } = useCategories();

  const {
    products,
    loading: productsLoading,
    fetchProducts,
  } = useProducts();

  /*
   * ==========================================
   * Initialize form
   * ==========================================
   */
  useEffect(() => {
    if (banner) {
      setForm({
        title: banner.title || "",
        link: Array.isArray(banner.link)
          ? banner.link
          : banner.link
          ? [banner.link]
          : [],
        linkType: banner.linkType || "None",
      });

      setImagePreview(banner.imageUrl || "");
      setImageFile(null);
    } else {
      setForm({
        title: "",
        link: [],
        linkType: "None",
      });

      setImagePreview("");
      setImageFile(null);
    }
  }, [banner, isOpen]);

  /*
   * ==========================================
   * Cleanup object URL
   * ==========================================
   */
  useEffect(() => {
    return () => {
      if (
        imagePreview &&
        imagePreview.startsWith("blob:")
      ) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  /*
   * ==========================================
   * Fetch products
   * ==========================================
   */
  useEffect(() => {
    if (form.linkType === "Product") {
      fetchProducts({ limit: 50 });
    }
  }, [
    form.linkType,
    fetchProducts,
  ]);

  /*
   * ==========================================
   * Options
   * ==========================================
   */
  const options =
    form.linkType === "Category"
      ? categories
      : form.linkType === "Product"
      ? products
      : [];

  const optionsLoading =
    form.linkType === "Category"
      ? categoriesLoading
      : form.linkType === "Product"
      ? productsLoading
      : false;

  /*
   * ==========================================
   * Get selected options
   * ==========================================
   */
  const selectedOptions = options.filter((option) =>
    form.link.includes(option._id)
  );

  /*
   * ==========================================
   * Basic change
   * ==========================================
   */
  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /*
   * ==========================================
   * Image
   * ==========================================
   */
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    if (
      imagePreview &&
      imagePreview.startsWith("blob:")
    ) {
      URL.revokeObjectURL(imagePreview);
    }

    const previewUrl = URL.createObjectURL(file);

    setImageFile(file);
    setImagePreview(previewUrl);
  };

  /*
   * ==========================================
   * Link type
   * ==========================================
   */
  const handleLinkTypeChange = (e) => {
    const newType = e.target.value;

    setForm((prev) => ({
      ...prev,
      linkType: newType,
      link: [],
    }));
  };

  /*
   * ==========================================
   * Add selected product/category
   * ==========================================
   */
  const handleLinkSelect = (e) => {
    const id = e.target.value;

    if (!id) {
      return;
    }

    setForm((prev) => {
      /*
       * منع تكرار نفس المنتج/category
       */
      if (prev.link.includes(id)) {
        return prev;
      }

      return {
        ...prev,
        link: [...prev.link, id],
      };
    });

    /*
     * Reset select
     */
    e.target.value = "";
  };

  /*
   * ==========================================
   * Remove selected item
   * ==========================================
   */
  const handleRemoveLink = (id) => {
    setForm((prev) => ({
      ...prev,
      link: prev.link.filter(
        (itemId) => itemId !== id
      ),
    }));
  };

  /*
   * ==========================================
   * Submit
   * ==========================================
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    /*
     * Title
     */
    formData.append("title", form.title);

    /*
     * Link Type
     */
    if (form.linkType !== "None") {
      formData.append(
        "linkType",
        form.linkType
      );

      /*
       * IMPORTANT
       *
       * API supports link as array.
       *
       * We send every selected ID
       * using the same field name.
       */
      form.link.forEach((id) => {
        formData.append("link", id);
      });
    }

    /*
     * Image
     */
    if (imageFile) {
      formData.append(
        "image",
        imageFile
      );
    }

    onSubmit(formData);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <h2 className="text-lg font-bold text-[#1a2e4a] mb-5">
          {banner
            ? "تعديل البانر"
            : "إضافة بانر جديد"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          dir="rtl"
        >
          {/* =========================
              Title
          ========================== */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">
              العنوان
            </label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="عرض الصيف..."
              required
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] focus:ring-2 focus:ring-[#3F5E8C]/10 transition"
            />
          </div>

          {/* =========================
              Image
          ========================== */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">
              صورة البانر
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required={!banner}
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

          {/* =========================
              Link Type
          ========================== */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#1a2e4a]">
              نوع الرابط
            </label>

            <select
              name="linkType"
              value={form.linkType}
              onChange={handleLinkTypeChange}
              className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] transition bg-white"
            >
              {LINK_TYPES.map(
                (type) => (
                  <option
                    key={type}
                    value={type}
                  >
                    {type === "Product"
                      ? "منتجات"
                      : type === "Category"
                      ? "تصنيفات"
                      : "بدون رابط"}
                  </option>
                )
              )}
            </select>
          </div>

          {/* =========================
              Products / Categories
          ========================== */}
          {form.linkType !== "None" && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#1a2e4a]">
                {form.linkType ===
                "Product"
                  ? "اختر المنتجات"
                  : "اختر التصنيفات"}
              </label>

              <select
                value=""
                onChange={handleLinkSelect}
                disabled={optionsLoading}
                className="px-3 py-2.5 border border-[#C8D8EE] rounded-lg text-sm outline-none focus:border-[#3F5E8C] transition bg-white"
              >
                <option value="">
                  {optionsLoading
                    ? "جاري التحميل..."
                    : form.linkType ===
                      "Product"
                    ? "-- اختر منتج --"
                    : "-- اختر تصنيف --"}
                </option>

                {options.map(
                  (option) => {
                    const alreadySelected =
                      form.link.includes(
                        option._id
                      );

                    return (
                      <option
                        key={option._id}
                        value={option._id}
                        disabled={
                          alreadySelected
                        }
                      >
                        {option.name}
                        {alreadySelected
                          ? " ✓"
                          : ""}
                      </option>
                    );
                  }
                )}
              </select>

              {/* =========================
                  Selected Items
              ========================== */}
              {form.link.length > 0 && (
                <div className="border border-[#C8D8EE] rounded-lg p-3 bg-[#F8FAFD]">
                  <div className="text-xs font-semibold text-[#7A9BBF] mb-2">
                    {form.linkType ===
                    "Product"
                      ? "المنتجات المختارة"
                      : "التصنيفات المختارة"}

                    <span className="mr-1">
                      ({form.link.length})
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    {form.link.map(
                      (id) => {
                        const item =
                          options.find(
                            (option) =>
                              option._id ===
                              id
                          );

                        return (
                          <div
                            key={id}
                            className="flex items-center justify-between gap-2 px-3 py-2 bg-white border border-[#D9E4F2] rounded-lg"
                          >
                            <span className="text-sm text-[#1a2e4a] truncate">
                              {item?.name ||
                                id}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveLink(
                                  id
                                )
                              }
                              className="flex-shrink-0 text-red-500 hover:text-red-700 text-xs font-bold"
                            >
                              حذف
                            </button>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================
              Actions
          ========================== */}
          <div className="flex justify-start gap-2.5 mt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#3F5E8C] hover:bg-[#2d4563] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition"
            >
              {loading
                ? "جاري الحفظ..."
                : banner
                ? "تحديث"
                : "إضافة"}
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
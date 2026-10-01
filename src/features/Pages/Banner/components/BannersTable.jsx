import { useEffect, useMemo, useState } from "react";

import ImagePreview from "../../../../shared/components/ImagePreview";
import {
  EditIcon,
  DeleteIcon,
} from "../../../../shared/components/Icons";

import { useCategories } from "../../Categories/hooks/UseCategories";
import { useProducts } from "../../Product/hooks/UseProducts";
import { productService } from "../../Product/services/ProductService";

const BannersTable = ({ banners, onEdit, onDelete }) => {
  const { categories, loading: categoriesLoading } = useCategories();

  const {
    products,
    loading: productsLoading,
    fetchProducts,
  } = useProducts();

  const [extraProducts, setExtraProducts] = useState({});
  const [loadingExtraProducts, setLoadingExtraProducts] = useState(false);

  // تحميل المنتجات عند فتح الجدول
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // تحويل المنتجات إلى Map للبحث السريع
  const productsMap = useMemo(() => {
    const map = new Map();

    products.forEach((product) => {
      map.set(String(product._id), product);
    });

    Object.values(extraProducts).forEach((product) => {
      if (product?._id) {
        map.set(String(product._id), product);
      }
    });

    return map;
  }, [products, extraProducts]);

  // تحويل التصنيفات إلى Map
  const categoriesMap = useMemo(() => {
    const map = new Map();

    categories.forEach((category) => {
      map.set(String(category._id), category);
    });

    return map;
  }, [categories]);

  // جمع IDs المنتجات المرتبطة بالبانرات
  const linkedProductIds = useMemo(() => {
    const ids = new Set();

    banners?.forEach((banner) => {
      if (banner.linkType !== "Product") return;

      const links = Array.isArray(banner.link)
        ? banner.link
        : banner.link
        ? [banner.link]
        : [];

      links.forEach((item) => {
        const id = typeof item === "object" ? item?._id : item;

        if (id) {
          ids.add(String(id));
        }
      });
    });

    return [...ids];
  }, [banners]);

  // تحميل أي منتج غير موجود في صفحة المنتجات الحالية
  useEffect(() => {
    if (productsLoading) return;

    const missingIds = linkedProductIds.filter(
      (id) => !productsMap.has(id)
    );

    if (missingIds.length === 0) return;

    let cancelled = false;

    const loadMissingProducts = async () => {
      setLoadingExtraProducts(true);

      const results = await Promise.allSettled(
        missingIds.map((id) => productService.getProduct(id))
      );

      if (cancelled) return;

      const fetched = {};

      results.forEach((result, index) => {
        if (result.status !== "fulfilled") return;

        const response = result.value;

        const product =
          response?.Data ||
          response?.data ||
          response;

        if (product?._id) {
          fetched[String(product._id)] = product;
        }
      });

      setExtraProducts((prev) => ({
        ...prev,
        ...fetched,
      }));

      setLoadingExtraProducts(false);
    };

    loadMissingProducts();

    return () => {
      cancelled = true;
    };
  }, [linkedProductIds, productsLoading, productsMap]);

  // تحويل الـ link إلى Array دائمًا
  const normalizeLinks = (link) => {
    if (Array.isArray(link)) return link;

    if (link) return [link];

    return [];
  };

  // استخراج الاسم من بيانات المنتج أو التصنيف
  const getItemName = (item) => {
    return (
      item?.name ||
      item?.title ||
      item?.nameAr ||
      item?.nameEn ||
      item?.productName ||
      item?.categoryName ||
      "بدون اسم"
    );
  };

  // الحصول على بيانات العناصر المرتبطة
  const getLinkedItems = (banner) => {
    const links = normalizeLinks(banner.link);

    return links.map((link) => {
      const id = typeof link === "object" ? link?._id : link;

      // لو الـ API رجّع بيانات العنصر كاملة بالفعل
      if (typeof link === "object" && getItemName(link) !== "بدون اسم") {
        return {
          id,
          data: link,
        };
      }

      const data =
        banner.linkType === "Product"
          ? productsMap.get(String(id))
          : categoriesMap.get(String(id));

      return {
        id,
        data,
      };
    });
  };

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
              {[
                "الصورة",
                "العنوان",
                "نوع الرابط",
                "المنتجات / التصنيفات المرتبطة",
                "الحالة",
                "الإجراءات",
              ].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-xs font-semibold text-[#3F5E8C] whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {banners.map((banner, idx) => {
              const linkedItems = getLinkedItems(banner);

              return (
                <tr
                  key={banner._id ?? idx}
                  className="border-b border-[#E8EFF8] hover:bg-[#F0F4FA] transition-colors"
                >
                  {/* الصورة */}
                  <td className="px-5 py-4">
                    <ImagePreview
                      src={banner.imageUrl}
                      alt={banner.title}
                      className="w-16 h-10 rounded-lg object-cover"
                    />
                  </td>

                  {/* العنوان */}
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-[#1a2e4a]">
                      {banner.title}
                    </p>
                  </td>

                  {/* نوع الرابط */}
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E8EFF8] text-[#3F5E8C]">
                      {banner.linkType === "Product"
                        ? "منتجات"
                        : banner.linkType === "Category"
                        ? "تصنيفات"
                        : "بدون ربط"}
                    </span>
                  </td>

                  {/* العناصر المرتبطة */}
                  <td className="px-5 py-4 min-w-[240px]">
                    {linkedItems.length === 0 ? (
                      <span className="text-xs text-gray-400">
                        بدون ربط
                      </span>
                    ) : (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs text-[#7A9BBF]">
                          عدد العناصر: {linkedItems.length}
                        </span>

                        <div className="flex flex-wrap gap-2">
                          {linkedItems.map(({ id, data }, index) => {
                            const isLoading =
                              banner.linkType === "Product"
                                ? productsLoading || loadingExtraProducts
                                : categoriesLoading;

                            return (
                              <div
                                key={id ?? index}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F0F4FA] border border-[#C8D8EE]"
                              >
                                {/* صورة المنتج إن وجدت */}
                                {data?.imageUrl && (
                                  <img
                                    src={data.imageUrl}
                                    alt={getItemName(data)}
                                    className="w-8 h-8 rounded-md object-cover"
                                  />
                                )}

                                <span className="text-xs font-semibold text-[#1a2e4a]">
                                  {data
                                    ? getItemName(data)
                                    : isLoading
                                    ? "جاري تحميل البيانات..."
                                    : "العنصر غير متاح"}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </td>

                  {/* الحالة */}
                  <td className="px-5 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        banner.isActive === true
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-500"
                      }`}
                    >
                      {banner.isActive === true ? "نشط" : "غير نشط"}
                    </span>
                  </td>

                  {/* الإجراءات */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEdit(banner)}
                        className="p-2 rounded-lg hover:bg-blue-50 transition-colors"
                        title="تعديل"
                      >
                        <EditIcon className="w-4 h-4 text-[#3F5E8C]" />
                      </button>

                      <button
                        onClick={() => onDelete(banner._id)}
                        className="p-2 rounded-lg hover:bg-red-50 transition-colors"
                        title="حذف"
                      >
                        <DeleteIcon className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BannersTable;
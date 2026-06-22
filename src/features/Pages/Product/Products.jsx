import React, { useState, useEffect } from "react";
import { useProducts } from "./hooks/UseProducts";
import ProductsTable from "./components/ProductsTable";
import ProductModal from "./components/ProductModal";
import DeleteConfirmationModal from "./components/DeleteConfirmationModal";
import { AddIcon } from "../../../shared/components/Icons";
import axiosInstance from "../../../shared/services/AxiosIntance";
import { showError, showSuccess } from "../../../shared/components/ConfirmDelete";


const Products = () => {
  // ============ STATES ============
  const [categories, setCategories] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const {
    products,
    loading,
    error,
    pagination,
    fetchProducts,
    deleteProduct,
    updateProduct,
    createProduct,
    toggleFeatured,
  } = useProducts();

  // ============ EFFECTS ============

  // جلب الفئات عند التحميل
  useEffect(() => {
    fetchCategories();
    // جلب المنتجات مباشرة عند التحميل
    fetchProducts({
      page: 1,
      limit: 10,
      sort: "newest",
    });
  }, []);

  // جلب المنتجات عند تغيير الصفحة أو البحث
  useEffect(() => {
    fetchProducts({
      page: currentPage,
      limit: 10,
      name: searchQuery,
      sort: "newest",
    });
  }, [currentPage, searchQuery]);

  // ============ HANDLERS ============

  // جلب الفئات - مع معالجة الأخطاء
  const fetchCategories = async () => {
    try {
      // جرب عدة endpoints للفئات
      let response;
      try {
        response = await axiosInstance.get("/admin/categories");
      } catch (err) {
        // إذا فشل، جرب endpoint آخر
        console.log("محاولة endpoint آخر للفئات...");
        response = await axiosInstance.get("/categories");
      }
      
      const data = response.data.data || response.data.Data || response.data;
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.warn("⚠️ لم نتمكن من جلب الفئات:", err.message);
      // استخدم فئات افتراضية
      setCategories([
        { _id: "default1", name: "فواكه" },
        { _id: "default2", name: "مكسرات ومجففات" },
        { _id: "default3", name: "حلويات شرقية" },
        { _id: "default4", name: "عصائر طازجة" },
      ]);
    }
  };

  // فتح مودال الإضافة
  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  // فتح مودال التعديل
  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  // فتح مودال الحذف
  const handleDeleteProduct = (id, name) => {
    setProductToDelete({ id, name });
    setDeleteModalOpen(true);
  };

  // تأكيد الحذف
  const handleConfirmDelete = async () => {
  if (!productToDelete) return;

  setIsDeleting(true);
  try {
    await deleteProduct(productToDelete.id);
    setDeleteModalOpen(false);
    setProductToDelete(null);

    showSuccess("تم حذف المنتج بنجاح");

    if (products.length === 1) {
      setCurrentPage(Math.max(1, currentPage - 1));
    } else {
      fetchProducts({
        page: currentPage,
        limit: 10,
        name: searchQuery,
        sort: "newest",
      });
    }
  } catch (err) {
    console.error("Error deleting product:", err);
    showError("حدث خطأ أثناء حذف المنتج");
  } finally {
    setIsDeleting(false);
  }
};

  // حفظ المنتج (إضافة أو تعديل)
  const handleSaveProduct = async (formData) => {
    setIsSaving(true);
    try {
      if (selectedProduct) {
        // تعديل
        await updateProduct(selectedProduct._id, {
          name: formData.name,
          details: formData.details,
          price: parseFloat(formData.price),
          offerPrice: formData.offerPrice
            ? parseFloat(formData.offerPrice)
            : null,
          offerEndDate: formData.offerEndDate || null,
          category: formData.category,
          isActive: formData.isActive,
          isMostRequested: formData.isMostRequested,
          images: formData.images,
        });
      } else {
        // إضافة
        await createProduct({
          name: formData.name,
          details: formData.details,
          price: parseFloat(formData.price),
          offerPrice: formData.offerPrice
            ? parseFloat(formData.offerPrice)
            : null,
          offerEndDate: formData.offerEndDate || null,
          category: formData.category,
          isActive: formData.isActive,
          isMostRequested: formData.isMostRequested,
          images: formData.images,
        });
      }

      // إعادة تحميل المنتجات
      fetchProducts({
        page: currentPage,
        limit: 10,
        name: searchQuery,
        sort: "newest",
      });
    } catch (err) {
      console.error("Error saving product:", err);
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  // تبديل حالة التميز
  const handleToggleFeatured = async (id, isMostRequested) => {
    try {
      await toggleFeatured(id, isMostRequested);
      fetchProducts({
        page: currentPage,
        limit: 10,
        name: searchQuery,
        sort: "newest",
      });
    } catch (err) {
      console.error("Error toggling featured:", err);
    }
  };

  // تغيير الصفحة
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // البحث
  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-[#1a2e4a]">المنتجات</h1>
          <p className="text-sm text-[#7A9BBF] mt-1">
            إدارة كاملة لمنتجات المتجر
          </p>
        </div>

        <button
          onClick={handleAddProduct}
          className="
            flex items-center gap-2 px-4 py-2.5
            bg-[#3F5E8C] text-white font-semibold rounded-lg
            hover:bg-[#2d4563] transition-colors
          "
        >
          <AddIcon className="w-5 h-5" />
          إضافة منتج جديد
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Products Table */}
      <ProductsTable
        products={products}
        loading={loading}
        pagination={pagination}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
        onToggleFeatured={handleToggleFeatured}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
      />

      {/* Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        product={selectedProduct}
        categories={categories}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
        }}
        onSave={handleSaveProduct}
        loading={isSaving}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        title={`حذف المنتج: ${productToDelete?.name}`}
        message="هل أنت متأكد من رغبتك في حذف هذا المنتج؟ سيتم حذف جميع البيانات المرتبطة به."
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setProductToDelete(null);
        }}
        loading={isDeleting}
      />
    </div>
  );
};

export default Products;
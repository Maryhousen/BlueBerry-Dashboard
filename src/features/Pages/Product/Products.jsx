import React, { useState, useEffect } from "react";
import { useProducts } from "./hooks/UseProducts";
import ProductsTable from "./components/ProductsTable";
import ProductModal from "./components/ProductModal";
import ProductViewModal from "./components/ProductViewModal";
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
  const [viewModalOpen, setViewModalOpen] = useState(false); // ✅ ناقصة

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
    fetchProductById,   // ✅ ناقصة من الـ destructuring
    singleProduct,      // ✅ ناقصة
    singleLoading,       // ✅ ناقصة
  } = useProducts();

  // ============ EFFECTS ============
  useEffect(() => {
    fetchCategories();
    fetchProducts({ page: 1, limit: 10, sort: "newest" });
  }, []);

  useEffect(() => {
    fetchProducts({
      page: currentPage,
      limit: 10,
      name: searchQuery,
      sort: "newest",
    });
  }, [currentPage, searchQuery]);

  // ============ HANDLERS ============
  const fetchCategories = async () => {
    try {
      let response;
      try {
        response = await axiosInstance.get("/admin/categories");
      } catch (err) {
        console.log("محاولة endpoint آخر للفئات...");
        response = await axiosInstance.get("/categories");
      }
      const data = response.data.data || response.data.Data || response.data;
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.warn("⚠️ لم نتمكن من جلب الفئات:", err.message);
      setCategories([
        { _id: "default1", name: "فواكه" },
        { _id: "default2", name: "مكسرات ومجففات" },
        { _id: "default3", name: "حلويات شرقية" },
        { _id: "default4", name: "عصائر طازجة" },
      ]);
    }
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (id, name) => {
    setProductToDelete({ id, name });
    setDeleteModalOpen(true);
  };

  const handleViewProduct = async (product) => {
    setViewModalOpen(true);
    await fetchProductById(product._id);
  };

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
        fetchProducts({ page: currentPage, limit: 10, name: searchQuery, sort: "newest" });
      }
    } catch (err) {
      console.error("Error deleting product:", err);
      showError("حدث خطأ أثناء حذف المنتج");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSaveProduct = async (formData) => {
    setIsSaving(true);
    try {
      if (selectedProduct) {
        await updateProduct(selectedProduct._id, {
          name: formData.name,
          details: formData.details,
          price: parseFloat(formData.price),
          offerPrice: formData.offerPrice ? parseFloat(formData.offerPrice) : null,
          offerEndDate: formData.offerEndDate || null,
          category: formData.category,
          isActive: formData.isActive,
          isMostRequested: formData.isMostRequested,
        });
      } else {
        await createProduct(formData);
      }
      fetchProducts({ page: currentPage, limit: 10, name: searchQuery, sort: "newest" });
    } catch (err) {
      console.error("Error saving product:", err);
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleFeatured = async (id, isMostRequested) => {
    try {
      await toggleFeatured(id, isMostRequested);
      fetchProducts({ page: currentPage, limit: 10, name: searchQuery, sort: "newest" });
    } catch (err) {
      console.error("Error toggling featured:", err);
    }
  };

  const handlePageChange = (page) => setCurrentPage(page);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-[#1a2e4a]">المنتجات</h1>
          <p className="text-sm text-[#7A9BBF] mt-1">إدارة كاملة لمنتجات المتجر</p>
        </div>
        <button
          onClick={handleAddProduct}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#3F5E8C] text-white font-semibold rounded-lg hover:bg-[#2d4563] transition-colors"
        >
          <AddIcon className="w-5 h-5" />
          إضافة منتج جديد
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      <ProductsTable
        products={products}
        loading={loading}
        pagination={pagination}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
        onToggleFeatured={handleToggleFeatured}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onView={handleViewProduct}
      />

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

      <ProductViewModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        product={singleProduct}
        loading={singleLoading}
      />
    </div>
  );
};

export default Products;
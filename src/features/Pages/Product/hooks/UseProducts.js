import { useState, useCallback } from "react";
import { productService } from "../services/ProductService";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    total: 0,
    pages: [],
    from: 0,
    to: 0,
  });
const [singleProduct, setSingleProduct] = useState(null);
const [singleLoading, setSingleLoading] = useState(false);


  // جلب قائمة المنتجات
  const fetchProducts = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await productService.listProducts(filters);
      
      // ✅ response.data يحتوي على المنتجات
      setProducts(response.data || []);
      
      // ✅ response.pagination يحتوي على الـ Meta
      if (response.pagination) {
        const { total = 0, page = 1, limit = 10 } = response.pagination;
        const totalPages = Math.ceil(total / limit);
        const pages = Array.from({ length: totalPages || 1 }, (_, i) => i + 1);
        
        setPagination({
          current: page,
          total: total,
          pages: pages,
          from: (page - 1) * limit + 1,
          to: Math.min(page * limit, total),
        });
      }
    } catch (err) {
      setError(err.message);
      console.error("Error fetching products:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // حذف منتج
  const deleteProduct = useCallback(async (id) => {
    try {
      await productService.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      return true;
    } catch (err) {
      setError(err.message);
      console.error("Error deleting product:", err);
      return false;
    }
  }, []);

  // تحديث منتج
  const updateProduct = useCallback(async (id, data) => {
    try {
      const response = await productService.updateProduct(id, data);
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? response.data : p))
      );
      return response;
    } catch (err) {
      setError(err.message);
      console.error("Error updating product:", err);
      throw err;
    }
  }, []);

  // إنشاء منتج
  const createProduct = useCallback(async (data) => {
    try {
      const response = await productService.createProduct(data);
      setProducts((prev) => [response.data, ...prev]);
      return response;
    } catch (err) {
      setError(err.message);
      console.error("Error creating product:", err);
      throw err;
    }
  }, []);

  // تبديل التميز
  const toggleFeatured = useCallback(async (id, isMostRequested) => {
    try {
      const response = await productService.toggleFeatured(id, isMostRequested);
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? response.data : p))
      );
      return response;
    } catch (err) {
      setError(err.message);
      console.error("Error toggling featured:", err);
      throw err;
    }
  }, []);

const fetchProductById = async (id) => {
  setSingleLoading(true);
  try {
    const res = await productService.getProduct(id);
    setSingleProduct(res.Data || res.data || null);
    return res;
  } catch (err) {
    console.error("Error fetching product:", err);
    setSingleProduct(null);
  } finally {
    setSingleLoading(false);
  }
};

  return {
    products,
    loading,
    error,
    pagination,
    fetchProducts,
    deleteProduct,
    updateProduct,
    createProduct,
    toggleFeatured,
    fetchProductById,
    singleProduct,      
    singleLoading,   
  };
};
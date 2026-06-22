import { useState, useEffect, useCallback } from "react";
import { categoriesService } from "../services/CategoriesService";

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await categoriesService.getAll();
      // handle both { data: [...] } and plain array responses
      setCategories(Array.isArray(data) ? data : data?.Data ?? []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  const createCategory = async (payload) => {
    const data = await categoriesService.create(payload);
    await fetchCategories();
    return data;
  };

  const updateCategory = async (id, payload) => {
    const data = await categoriesService.update(id, payload);
    await fetchCategories();
    return data;
  };

  const deleteCategory = async (id) => {
    await categoriesService.delete(id);
    setCategories((prev) => prev.filter((c) => c._id !== id));
  };

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
};
import { useState, useEffect, useCallback } from "react";
import { bannersService } from "../services/BannersService";

export const useBanners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBanners = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await bannersService.getAll();

      setBanners(Array.isArray(res.Data) ? res.Data : []);
    } catch (error) {
      console.error("Fetch banners error:", error);
      setError("حدث خطأ أثناء تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  const createBanner = async (payload) => {
    const res = await bannersService.create(payload);

    await fetchBanners();

    return res;
  };

  const updateBanner = async (id, payload) => {
    const res = await bannersService.update(id, payload);

    await fetchBanners();

    return res;
  };

  const deleteBanner = async (id) => {
    await bannersService.delete(id);

    setBanners((prev) =>
      prev.filter((banner) => banner._id !== id)
    );
  };

  useEffect(() => {
    fetchBanners();
  }, [fetchBanners]);

  return {
    banners,
    loading,
    error,
    refetch: fetchBanners,
    createBanner,
    updateBanner,
    deleteBanner,
  };
};
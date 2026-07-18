import { useState, useEffect } from "react";
import { getUsersForDrivers } from "../services/OrdersService";

const DRIVER_ROLE = "موظف توصيل";
const PAGE_LIMIT = 50;

const useDrivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchAllDrivers = async () => {
      setLoading(true);
      setError("");
      try {
        let page = 1;
        let allUsers = [];
        let hasMore = true;

        while (hasMore) {
          const res = await getUsersForDrivers(page);
          const items = res.data?.Data?.items ?? [];
          allUsers = [...allUsers, ...items];
          hasMore = items.length === PAGE_LIMIT;
          page++;
        }

        if (!cancelled) {
          setDrivers(allUsers.filter((u) => u.role === DRIVER_ROLE));
        }
      } catch {
        if (!cancelled) setError("تعذر تحميل قائمة المناديب");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchAllDrivers();
    return () => { cancelled = true; };
  }, []);

  return { drivers, loading, error };
};

export default useDrivers;
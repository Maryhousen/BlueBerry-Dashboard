import { useState, useEffect } from "react";
import axiosInstance from "../../../shared/services/AxiosIntance";
import { MoneyIcon, PackageIcon, UsersIcon, StudentIcon } from "../../../shared/components/Icons";

const statCards = [
  { key: "totalSales",         label: "إجمالي المبيعات",      Icon: MoneyIcon,   suffix: " ج.م" },
  { key: "totalOrders",        label: "إجمالي الطلبات",       Icon: PackageIcon, suffix: ""     },
  { key: "totalUsers",         label: "إجمالي المستخدمين",    Icon: UsersIcon,   suffix: ""     },
  { key: "newUsersLast30Days", label: "مستخدمون جدد (30 يوم)", Icon: StudentIcon, suffix: ""     },
];

const Home = () => {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get("/admin/stats");
        setStats(res.data?.Data ?? null);
      } catch {
        setError("حدث خطأ أثناء جلب الإحصائيات");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div dir="rtl" className="flex flex-col gap-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-[#1a2e4a]">لوحة التحكم</h1>
        <p className="text-sm text-[#7A9BBF] mt-1">نظرة عامة على أداء المتجر</p>
      </div>

      {/* Error */}
      {error && (
        <div className="px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
          {error}
        </div>
      )}

      {/* Cards */}
      {loading ? (
        <div className="flex items-center gap-3 py-12 text-[#7A9BBF] text-sm">
          <div className="w-5 h-5 border-2 border-[#C8D8EE] border-t-[#3F5E8C] rounded-full animate-spin" />
          جاري التحميل...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map(({ key, label, Icon, suffix }) => (
            <div
              key={key}
              className="bg-white border border-[#C8D8EE] rounded-xl px-5 py-5 shadow-[0_2px_12px_rgba(63,94,140,0.08)] flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#7A9BBF] font-medium">{label}</p>
                <span className="text-2xl"><Icon className="w-6 h-6 text-[#3F5E8C]" /></span>
              </div>
              <p className="text-3xl font-bold text-[#1a2e4a]">
                {stats?.[key]?.toLocaleString("ar-EG") ?? 0}
                {suffix && <span className="text-base font-normal text-[#7A9BBF] mr-1">{suffix}</span>}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
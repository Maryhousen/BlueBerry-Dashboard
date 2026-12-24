import { useState, useEffect, useCallback, createElement } from "react";
import axiosInstance from "../../../shared/services/AxiosIntance";
import {
  MoneyIcon,
  PackageIcon,
  UsersIcon,
  StudentIcon,
  ChartIcon,
} from "../../../shared/components/Icons";

const statCards = [
  { key: "totalSales",         label: "إجمالي المبيعات",      Icon: MoneyIcon,   suffix: " ل.س" },
  { key: "totalOrders",        label: "إجمالي الطلبات",       Icon: PackageIcon, suffix: ""     },
  { key: "totalUsers",         label: "إجمالي المستخدمين",    Icon: UsersIcon,   suffix: ""     },
  { key: "newUsersLast30Days", label: "مستخدمون جدد (30 يوم)", Icon: StudentIcon, suffix: ""     },
];

const Home = () => {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosInstance.get("/admin/stats");
      setStats(res.data?.Data ?? null);
    } catch {
      setError("حدث خطأ أثناء جلب الإحصائيات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const chartData = (stats?.ordersByDay ?? []).map(({ date, count }) => ({
    date,
    count,
    label: new Intl.DateTimeFormat("ar-EG", {
      weekday: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${date}T00:00:00Z`)),
  }));
  const maxOrders = Math.max(...chartData.map(({ count }) => count), 1);
  const chartWidth = 720;
  const chartBaseline = 212;
  const chartTop = 30;
  const chartHeight = chartBaseline - chartTop;
  const chartPadding = 44;
  const slotWidth = (chartWidth - chartPadding * 2) / Math.max(chartData.length, 1);
  const barWidth = Math.min(48, slotWidth * 0.54);

  return (
    <div dir="rtl" className="flex flex-col gap-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-[#1a2e4a]">لوحة التحكم</h1>
        <p className="text-sm text-[#7A9BBF] mt-1">نظرة عامة على أداء المتجر</p>
      </div>

      {/* Error */}
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchStats}
            disabled={loading}
            className="font-semibold underline underline-offset-2 disabled:opacity-50"
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {loading ? (
        <div
          className="flex min-h-52 items-center justify-center gap-3 text-[#7A9BBF] text-sm"
          role="status"
          aria-live="polite"
        >
          <div className="w-5 h-5 border-2 border-[#C8D8EE] border-t-[#3F5E8C] rounded-full animate-spin" />
          جاري تحميل إحصائيات المتجر...
        </div>
      ) : stats ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map(({ key, label, Icon, suffix }) => (
              <div
                key={key}
                className="bg-white border border-[#C8D8EE] rounded-xl px-5 py-5 shadow-[0_2px_12px_rgba(63,94,140,0.08)] flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#7A9BBF] font-medium">{label}</p>
                  <span className="rounded-lg bg-[#EEF3FA] p-2">
                    {createElement(Icon, { className: "w-6 h-6 text-[#3F5E8C]" })}
                  </span>
                </div>
                <p className="text-3xl font-bold text-[#1a2e4a]">
                  {(stats[key] ?? 0).toLocaleString("ar-EG")}
                  {suffix && (
                    <span className="text-base font-normal text-[#7A9BBF] mr-1">
                      {suffix}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>

          <section className="bg-white border border-[#C8D8EE] rounded-xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(63,94,140,0.08)]">
            <div className="flex items-start gap-3 mb-5">
              <span className="rounded-lg bg-[#EEF3FA] p-2">
                <ChartIcon className="w-6 h-6 text-[#3F5E8C]" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#1a2e4a]">
                  الطلبات خلال آخر 7 أيام
                </h2>
                <p className="text-sm text-[#7A9BBF] mt-1">
                  عدد الطلبات المنشأة يوميًا
                </p>
              </div>
            </div>

            {chartData.length ? (
              <div className="w-full">
                <svg
                  viewBox={`0 0 ${chartWidth} 270`}
                  role="img"
                  aria-label="مخطط أعمدة يوضح عدد الطلبات في كل يوم خلال آخر سبعة أيام"
                  className="w-full h-auto overflow-visible"
                >
                  {[0, 0.5, 1].map((ratio) => {
                    const y = chartBaseline - chartHeight * ratio;
                    const value = Math.round(maxOrders * ratio);
                    return (
                      <g key={ratio}>
                        <line
                          x1={chartPadding}
                          y1={y}
                          x2={chartWidth - chartPadding}
                          y2={y}
                          stroke="#E8EEF6"
                          strokeDasharray={ratio === 0 ? undefined : "4 5"}
                        />
                        <text
                          x={chartPadding - 12}
                          y={y + 4}
                          textAnchor="end"
                          fill="#7A9BBF"
                          fontSize="12"
                        >
                          {value.toLocaleString("ar-EG")}
                        </text>
                      </g>
                    );
                  })}
                  {chartData.map(({ date, count, label }, index) => {
                    const height = count ? Math.max((count / maxOrders) * chartHeight, 5) : 0;
                    const x =
                      chartPadding +
                      index * slotWidth +
                      (slotWidth - barWidth) / 2;
                    const y = chartBaseline - height;
                    return (
                      <g key={date}>
                        {count > 0 && (
                          <rect
                            x={x}
                            y={y}
                            width={barWidth}
                            height={height}
                            rx="6"
                            fill={index === chartData.length - 1 ? "#F79800" : "#3F5E8C"}
                          >
                            <title>
                              {label}: {count.toLocaleString("ar-EG")} طلب
                            </title>
                          </rect>
                        )}
                        <text
                          x={x + barWidth / 2}
                          y={chartBaseline + 24}
                          textAnchor="middle"
                          fill="#7A9BBF"
                          fontSize="12"
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            ) : (
              <p className="py-12 text-center text-sm text-[#7A9BBF]">
                لا توجد بيانات للطلبات خلال هذه الفترة
              </p>
            )}
          </section>
        </>
      ) : null}
    </div>
  );
};

export default Home;
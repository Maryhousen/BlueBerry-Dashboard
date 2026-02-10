import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RevenueChart = ({ data, currency = "DZD" }) => {
  const chartData = data?.ticks01to10?.map((tick, index) => ({
    day: tick,
    current: data?.revenueSeriesCurrent7?.[index] || 0,
    previous: data?.revenueSeriesPrev7?.[index] || 0,
  })) || [];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Revenue</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {data?.revenueDisplay || `${currency} 0`}
          </p>
          <p className="text-sm text-green-600 mt-1">
            ↑ {data?.revenueWoWDisplay || "0% vs last week"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {data?.salesPeriodLabel || "Sales from 1-12 Dec, 2020"}
          </p>
        </div>
        <button className="text-blue-600 text-sm font-medium hover:underline">
          {data?.viewReportText || "View Report"}
        </button>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e2e8f0',
              borderRadius: '8px' 
            }}
          />
          <Legend />
          <Bar 
            dataKey="current" 
            fill="#6366f1" 
            name={data?.last7DaysLabel || "Last 7 days"} 
            radius={[4, 4, 0, 0]}
          />
          <Bar 
            dataKey="previous" 
            fill="#e2e8f0" 
            name={data?.lastWeekLabel || "Last Week"} 
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;
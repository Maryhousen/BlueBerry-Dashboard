const statusStyles = {
  "تم الطلب":       "bg-blue-50 text-blue-600 border-blue-200",
  "قيد التنفيذ":    "bg-yellow-50 text-yellow-600 border-yellow-200",
  "تم التوصيل":     "bg-green-50 text-green-600 border-green-200",
  "ملغي":           "bg-red-50 text-red-600 border-red-200",
};

const OrderStatusBadge = ({ status }) => (
  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusStyles[status] || "bg-gray-50 text-gray-600 border-gray-200"}`}>
    {status}
  </span>
);

export default OrderStatusBadge;
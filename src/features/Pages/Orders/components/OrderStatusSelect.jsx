const STATUS_OPTIONS = [
  "تم الطلب",
  "قيد التحضير",
  "تم التحضير",
  "قيد التوصيل",
  "تم التوصيل",
  "ملغي",
];

const OrderStatusSelect = ({ value, onChange, disabled }) => (
  <select
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    disabled={disabled}
    className="w-full rounded-lg px-3 py-2 text-sm outline-none bg-white border-[1.5px] border-[#C8D8EE] text-[#1a2e4a] focus:border-[#3F5E8C] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    style={{ fontFamily: "'Cairo', sans-serif" }}
  >
    {STATUS_OPTIONS.map((status) => (
      <option key={status} value={status}>
        {status}
      </option>
    ))}
  </select>
);

export default OrderStatusSelect;
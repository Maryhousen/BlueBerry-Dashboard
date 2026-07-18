import React from "react";

const STATUS_STYLES = {
  "قيد الانتظار": "bg-[#FEF3E2] text-[#B8860B]",
  "تم التوصيل": "bg-[#E7F7EF] text-[#1E7A4C]",
  "ملغي": "bg-[#FDEAEA] text-[#C0392B]",
};

const OrderStatusBadge = ({ status }) => {
  const style = STATUS_STYLES[status] || "bg-[#E8EFF8] text-[#3F5E8C]";

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${style}`}
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {status || "—"}
    </span>
  );
};

export default OrderStatusBadge;
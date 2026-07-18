import React from "react";
import { ORDER_TABS, ORDER_TAB_LABELS } from "../constants/OrderEnums";

const OrderTabs = ({ activeTab, onChange }) => {
  return (
    <div className="flex items-center gap-2 mb-6" dir="rtl">
      {Object.values(ORDER_TABS).map((tabValue) => (
        <button
          key={tabValue}
          onClick={() => onChange(tabValue)}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer transition-colors ${
            activeTab === tabValue
              ? "bg-[#3F5E8C] text-white"
              : "bg-[#E8EFF8] text-[#3F5E8C] hover:bg-[#C8D8EE]"
          }`}
          style={{ fontFamily: "'Cairo', sans-serif" }}
        >
          {ORDER_TAB_LABELS[tabValue]}
        </button>
      ))}
    </div>
  );
};

export default OrderTabs;
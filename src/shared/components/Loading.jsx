import React from "react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: "#5aac8e", borderTopColor: "transparent" }}
        />
        <p className="text-sm text-slate-500">جاري التحميل...</p>
      </div>
    </div>
  );
};

export default Loading;
import React from "react";

const Error = ({ message = "حدث خطأ غير متوقع" }) => {
  return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
        <p className="font-semibold">⚠️ خطأ</p>
        <p className="text-sm mt-1">{message}</p>
      </div>
    </div>
  );
};

export default Error;

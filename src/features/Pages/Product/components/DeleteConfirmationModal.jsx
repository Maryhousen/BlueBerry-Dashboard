import React from "react";
import { WarningIcon, CloseIcon } from "../../../../shared/components/Icons";

const DeleteConfirmationModal = ({
  isOpen,
  title,
  message = "هل أنت متأكد من رغبتك في حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.",
  onConfirm,
  onCancel,
  loading = false,
  isDangerous = true,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b border-[#C8D8EE]">
          <div className="flex gap-3 flex-1">
            <div className="p-3 bg-red-100 rounded-lg">
              <WarningIcon className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1a2e4a]">{title}</h2>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-1 hover:bg-gray-100 rounded-lg transition"
          >
            <CloseIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Message */}
        <div className="p-6">
          <p className="text-sm text-[#7A9BBF]">{message}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 p-6 border-t border-[#C8D8EE] bg-[#F0F4FA]">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 px-4 py-2.5 border border-[#C8D8EE] rounded-lg text-[#3F5E8C] font-semibold hover:bg-white disabled:opacity-50 transition"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 transition"
          >
            {loading ? "جاري الحذف..." : "حذف"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
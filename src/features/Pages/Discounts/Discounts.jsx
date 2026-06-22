import { useState } from "react";
import { useDiscounts } from "./hooks/UseDiscounts";
import DiscountsTable from "./components/DiscountsTable";
import DiscountModal from "./components/DiscountModal";
import { AddIcon } from "../../../shared/components/Icons";
import Swal from "sweetalert2";
import { confirmDelete, showError, showSuccess } from "../../../shared/components/ConfirmDelete";

const Discounts = () => {
  const { discounts, loading, error, createDiscount, deleteDiscount } = useDiscounts();

  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);


const handleSubmit = async (form) => {
  setSubmitting(true);
  try {
    await createDiscount(form);
    setModalOpen(false);
    Swal.fire({
      icon: "success",
      title: "تمت الإضافة",
      text: "تم إضافة كود الخصم بنجاح",
      confirmButtonColor: "#3F5E8C",
      confirmButtonText: "حسناً",
    });
  } catch (err) {
    const response = err?.response?.data;
    if (Array.isArray(response?.Data) && response.Data.length > 0) {
      const errorList = response.Data
        .map((e) => `<li style="text-align:right">${e.message}</li>`)
        .join("");
      Swal.fire({
        icon: "error",
        title: "فشل التحقق من البيانات",
        html: `<ul style="padding:0;margin:0;list-style:none;font-family:'Cairo',sans-serif">${errorList}</ul>`,
        confirmButtonColor: "#3F5E8C",
        confirmButtonText: "حسناً",
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "حدث خطأ",
        text: response?.Message ?? "يرجى المحاولة مرة أخرى",
        confirmButtonColor: "#3F5E8C",
        confirmButtonText: "حسناً",
      });
    }
  } finally {
    setSubmitting(false);
  }
};

const handleDelete = async (id) => {
  if (!(await confirmDelete("هل أنت متأكد من حذف كود الخصم هذا؟"))) return;

  try {
    await deleteDiscount(id);
    showSuccess("تم حذف كود الخصم بنجاح");
  } catch {
    showError("حدث خطأ أثناء حذف كود الخصم");
  }
};

  return (
    <div className="space-y-6 pb-8" dir="rtl" style={{ fontFamily: "'Cairo', sans-serif" }}>
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2e4a]">أكواد الخصم</h1>
          <p className="text-sm text-[#7A9BBF] mt-1">إجمالي {discounts.length} كود</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#3F5E8C] text-white font-semibold rounded-lg hover:bg-[#2d4563] transition-colors text-sm"
        >
          <AddIcon className="w-4 h-4" />
          إضافة كود
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
          {error}
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="flex items-center gap-3 py-12 text-[#7A9BBF] text-sm">
          <div className="w-5 h-5 border-2 border-[#C8D8EE] border-t-[#3F5E8C] rounded-full animate-spin" />
          جاري التحميل...
        </div>
      ) : (
        <DiscountsTable discounts={discounts} onDelete={handleDelete} />
      )}

      {/* Modal */}
      <DiscountModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        loading={submitting}
      />
    </div>
  );
};

export default Discounts;
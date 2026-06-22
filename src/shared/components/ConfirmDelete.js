import Swal from "sweetalert2";

export const confirmDelete = async (message = "هل أنت متأكد من الحذف؟") => {
  const result = await Swal.fire({
    title: message,
    text: "لن تتمكن من التراجع عن هذا الإجراء!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3F5E8C",
    cancelButtonColor: "#d33",
    confirmButtonText: "نعم, حذف",
    cancelButtonText: "إلغاء",
  });
  return result.isConfirmed;
};

export const showSuccess = (message = "تمت العملية بنجاح") => {
  Swal.fire({ title: "تم!", text: message, icon: "success", confirmButtonColor: "#3F5E8C" });
};

export const showError = (message = "حدث خطأ ما") => {
  Swal.fire({ title: "خطأ", text: message, icon: "error", confirmButtonColor: "#3F5E8C" });
};
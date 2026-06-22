import { useState } from "react";
import { useCategories } from "./hooks/UseCategories";
import CategoriesTable from "./components/CategoriesTable";
import CategoryModal from "./components/CategoryModal";
import { confirmDelete, showError, showSuccess } from "../../../shared/components/ConfirmDelete";

const Categories = () => {
  const { categories, loading, error, createCategory, updateCategory, deleteCategory } =
    useCategories();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const openCreate = () => { setSelectedCategory(null); setModalOpen(true); };
  const openEdit = (cat) => { setSelectedCategory(cat); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setSelectedCategory(null); };

  const handleSubmit = async (form) => {
    setSubmitting(true);
    try {
      if (selectedCategory) {
        await updateCategory(selectedCategory._id, form);
      } else {
        await createCategory(form);
      }
      closeModal();
    } catch (err) {
      alert(err?.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!(await confirmDelete("هل أنت متأكد من حذف هذا التصنيف؟"))) return;
    try {
      await deleteCategory(id);
      showSuccess("تم حذف التصنيف؟ بنجاح");
    } catch (err) {
       showError("حدث خطأ أثناء الحذف");
    }
  };

  return (
    <div dir="rtl" className="p-6 w-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2e4a]">التصنيفات</h1>
          <p className="text-sm text-[#7A9BBF] mt-1">
            إجمالي التصنيفات: {categories.length}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2.5 bg-[#3F5E8C] hover:bg-[#2d4563] text-white text-sm font-semibold rounded-lg transition"
        >
          + إضافة تصنيف جديد
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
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
        <CategoriesTable categories={categories} onEdit={openEdit} onDelete={handleDelete} />
      )}

      {/* Modal */}
      <CategoryModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        category={selectedCategory}
        loading={submitting}
      />
    </div>
  );
};

export default Categories;
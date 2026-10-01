import { useState } from "react";
import { useBanners } from "./hooks/UseBanners";
import BannersTable from "./components/BannersTable";
import BannerModal from "./components/BannerModal";
import { AddIcon } from "../../../shared/components/Icons";
import {
  confirmDelete,
  showError,
  showSuccess,
} from "../../../shared/components/ConfirmDelete";

const Banner = () => {
  const {
    banners,
    loading,
    error,
    createBanner,
    updateBanner,
    deleteBanner,
  } = useBanners();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const openCreate = () => {
    setSelectedBanner(null);
    setModalOpen(true);
  };

  const openEdit = (banner) => {
    setSelectedBanner(banner);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedBanner(null);
  };

  const handleSubmit = async (formData) => {
    setSubmitting(true);

    try {
      if (selectedBanner) {
        await updateBanner(selectedBanner._id, formData);
      } else {
        await createBanner(formData);
      }

      closeModal();
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          err?.response?.data?.Message ||
          "حدث خطأ"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!(await confirmDelete("هل أنت متأكد من حذف هذا البانر؟"))) {
      return;
    }

    try {
      await deleteBanner(id);
      showSuccess("تم حذف البانر بنجاح");
    } catch {
      showError("حدث خطأ أثناء الحذف");
    }
  };

  return (
    <div
      className="space-y-6 pb-8"
      dir="rtl"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-[#1a2e4a]">
            البانرات الإعلانية
          </h1>

          <p className="text-sm text-[#7A9BBF] mt-1">
            إجمالي {banners.length} بانر
          </p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#3F5E8C] text-white font-semibold rounded-lg hover:bg-[#2d4563] transition-colors text-sm"
        >
          <AddIcon className="w-4 h-4" />
          إضافة بانر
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
        <BannersTable
          banners={banners}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Modal */}
      <BannerModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        banner={selectedBanner}
        loading={submitting}
      />
    </div>
  );
};

export default Banner;
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import useUserDetails from "../hooks/UseUserDetails";
import UserDetailsSkeleton from "../components/UserDetailsSkeleton";
import UserModal from "../components/Usermodal";
import { BackIcon, EditIcon, DeleteIcon, MailIcon, PhoneIcon, CalendarIcon } from "../../../../shared/components/Icons";

const roleMap = {
  "أدمن": "أدمن",
  "مشرف": "مشرف",
  "زبون": "زبون",
  "موظف توصيل": "موظف توصيل",
};

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 p-4 rounded-xl border border-[#E8EFF8] bg-white">
    <div className="w-10 h-10 rounded-lg bg-[#E8EFF8] flex items-center justify-center flex-shrink-0">
      <Icon className="w-5 h-5 text-[#3F5E8C]" />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-[#7A9BBF]">{label}</p>
      <p className="text-sm font-semibold text-[#1a2e4a] truncate">{value || "-"}</p>
    </div>
  </div>
);

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading, error, editUser, removeUser } = useUserDetails(id);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

 

  const handleModalSubmit = async (formData) => {
    await editUser(formData);
    setIsModalOpen(false);
  };

  if (loading) {
    return (
      <div dir="rtl" style={{ fontFamily: "'Cairo', sans-serif" }}>
        <UserDetailsSkeleton />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div
        dir="rtl"
        className="flex flex-col items-center justify-center gap-3 py-16"
        style={{ fontFamily: "'Cairo', sans-serif" }}
      >
        <p className="text-sm text-red-600">{error || "المستخدم غير موجود"}</p>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-lg bg-[#3F5E8C] text-white text-sm font-semibold"
        >
          الرجوع
        </button>
      </div>
    );
  }

  return (
    <div dir="rtl" className="flex flex-col gap-5" style={{ fontFamily: "'Cairo', sans-serif" }}>
      {/* ── Back ── */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-[#7A9BBF] hover:text-[#3F5E8C] transition-colors w-fit"
      >
        <BackIcon className="w-4 h-4" />
        الرجوع لقائمة المستخدمين
      </button>

      {/* ── Header Card ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-[#E8EFF8] shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#3F5E8C] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {user.fullName?.[0] ?? "؟"}
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#1a2e4a]">{user.fullName}</h2>
            <span className="inline-block mt-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E8EFF8] text-[#3F5E8C]">
              {roleMap[user.role] ?? user.role}
            </span>
          </div>
        </div>

        {/* <div className="flex items-center gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-blue-500 border border-blue-200 hover:bg-blue-50 transition-colors"
          >
            <EditIcon className="w-4 h-4" />
            تعديل
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-red-500 border border-red-200 hover:bg-red-50 transition-colors disabled:opacity-50"
          >
            <DeleteIcon className="w-4 h-4" />
            {deleting ? "جاري الحذف..." : "حذف"}
          </button>
        </div> */}
      </div>

      {/* ── Info Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <InfoCard icon={MailIcon} label="البريد الإلكتروني" value={user.email} />
        <InfoCard icon={PhoneIcon} label="رقم الهاتف" value={user.phone} />
        <InfoCard
          icon={CalendarIcon}
          label="تاريخ التسجيل"
          value={user.createdAt && new Date(user.createdAt).toLocaleDateString("ar-EG")}
        />
        <InfoCard
          icon={CalendarIcon}
          label="آخر تعديل"
          value={user.updatedAt && new Date(user.updatedAt).toLocaleDateString("ar-EG")}
        />
      </div>

      {/* ── Edit Modal ── */}
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        initialData={user}
        isEditing
      />
    </div>
  );
};

export default UserDetails;
import { useState } from "react";
import useUsers from "./hooks/UseUsers";
import Table from "../../../shared/components/Table";
import { AddIcon, DeleteIcon, EditIcon, ShowIcon } from "../../../shared/components/Icons";
import UserModal from "./components/Usermodal";
import { Link } from "react-router-dom";

const roleMap = {
  "أدمن": "أدمن",
  "مشرف": "مشرف",
  "زبون": "زبون",
  "موظف توصيل": "موظف توصيل",
};

const columns = (handleDelete, handleEdit) => [
  {
  key:   "fullName",
  label: "الاسم الكامل",
  render: (row) => (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-[#3F5E8C] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
        {row.fullName?.[0] ?? "؟"}
      </div>
      <div>
        <p className="text-sm font-semibold text-[#1a2e4a]">{row.fullName}</p>
        <p className="text-xs text-[#7A9BBF]">{row.email}</p>
      </div>
    </div>
  ),
},
  {
    key:   "role",
    label: "الدور",
    render: (row) => (
      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E8EFF8] text-[#3F5E8C]">
        {roleMap[row.role] ?? row.role}
      </span>
    ),
  },
  {
    key:   "phone",
    label: "رقم الهاتف",
    render: (row) => (
      <p className="text-sm text-[#1a2e4a]">{row.phone}</p>
    ),
  },
  {
    key:   "createdAt",
    label: "تاريخ التسجيل",
    render: (row) => (
      <p className="text-sm text-[#7A9BBF]">
        {new Date(row.createdAt).toLocaleDateString("ar-EG")}
      </p>
    ),
  },
  {
    key:   "updatedAt",
    label: "تاريخ التعديل",
    render: (row) => (
      <p className="text-sm text-[#7A9BBF]">
        {new Date(row.updatedAt).toLocaleDateString("ar-EG") || "-"}
      </p>
    ),
  },
  {
    key:   "actions",
    label: "إجراءات",
    render: (row) => (
      <div className="flex items-center gap-2">
        <Link
          to={`/users/${row._id}`}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#3F5E8C] border border-[#E8EFF8] hover:bg-[#E8EFF8] transition-colors"
        >
          <ShowIcon className="w-3.5 h-3.5" />
        </Link>
        <button
          onClick={() => handleEdit(row)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-500 border border-blue-200 hover:bg-blue-50 transition-colors"
          style={{ fontFamily: "'Cairo', sans-serif" }}
        >
          <EditIcon className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => handleDelete(row)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
          style={{ fontFamily: "'Cairo', sans-serif" }}
        >
          <DeleteIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    ),
  },
];

const Customers = () => {
  const {
    users,
    loading,
    error,
    search,
    setSearch,
    pagination,
    handleDelete,
    handleAdd,
    handleUpdate,
    refetch,
  } = useUsers();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const handleOpenModal = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleModalSubmit = async (formData) => {
  if (editingUser) {
    await handleUpdate(editingUser._id, formData);
  } else {
    await handleAdd(formData);
  }
  handleModalClose();
  refetch();
};

  return (
    <div
      dir="rtl"
      className="flex flex-col gap-5"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {/* ── Page Title & Add Button ── */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#1a2e4a]">المستخدمين</h2>
          <p className="text-sm text-[#7A9BBF] mt-0.5">
            إدارة جميع المستخدمين المسجّلين في النظام
          </p>
        </div>
        <button
          onClick={handleOpenModal}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F79800] text-white text-sm font-semibold hover:bg-[#e68900] transition-colors shadow-lg"
        >
          <AddIcon className="w-4 h-4" />
          إضافة مستخدم
        </button>
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
          {error}
        </div>
      )}

      {/* ── Table ── */}
      <Table
        title="قائمة المستخدمين"
        subtitle={`إجمالي ${pagination.total} مستخدم`}
        columns={columns(handleDelete, handleEditClick)}
        data={users}
        loading={loading}
        emptyMessage="لا يوجد مستخدمون حتى الآن"
        searchPlaceholder="ابحث بالاسم أو البريد..."
        onSearch={setSearch}
        pagination={pagination}
      />

      {/* ── User Modal ── */}
      <UserModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        initialData={editingUser}
        isEditing={!!editingUser}
      />
    </div>
  );
};

export default Customers;
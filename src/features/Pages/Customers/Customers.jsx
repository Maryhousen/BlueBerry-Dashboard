import useUsers from "./hooks/UseUsers";
import Table from "../../../shared/components/Table";
import { DeleteIcon } from "../../../shared/components/Icons";

const roleMap = {
  Admin: "مدير",
  User:  "مستخدم",
};

const columns = (handleDelete) => [
  {
    key:   "fullName",
    label: "الاسم الكامل",
    render: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-[#3F5E8C] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          {row.firstName?.[0] ?? "؟"}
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
    key:   "isEmailVerified",
    label: "البريد مُفعَّل",
    render: (row) => (
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
          row.isEmailVerified
            ? "bg-green-50 text-green-600"
            : "bg-red-50 text-red-500"
        }`}
      >
        {row.isEmailVerified ? "مفعّل" : "غير مفعّل"}
      </span>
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
    key:   "actions",
    label: "إجراءات",
    render: (row) => (
      <button
        onClick={() => handleDelete(row)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
        style={{ fontFamily: "'Cairo', sans-serif" }}
      >
        <DeleteIcon className="w-3.5 h-3.5" />
      </button>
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
  } = useUsers();

  return (
    <div
      dir="rtl"
      className="flex flex-col gap-5"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {/* ── Page Title ── */}
      <div>
        <h2 className="text-xl font-bold text-[#1a2e4a]">المستخدمين</h2>
        <p className="text-sm text-[#7A9BBF] mt-0.5">
          إدارة جميع المستخدمين المسجّلين في النظام
        </p>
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
        columns={columns(handleDelete)}
        data={users}
        loading={loading}
        emptyMessage="لا يوجد مستخدمون حتى الآن"
        searchPlaceholder="ابحث بالاسم أو البريد..."
        onSearch={setSearch}
        pagination={pagination}
      />
    </div>
  );
};

export default Customers;
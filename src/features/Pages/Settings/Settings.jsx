import useSettings from "./hooks/UseSettings";
import Loading from "../../../shared/components/Loading";
import { EyeIcon } from "../../../shared/components/Icons";

/* ── Reusable password field ── */
const PasswordField = ({ label, name, value, onChange, show, onToggle, placeholder }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-semibold text-[#3F5E8C]">{label}</label>
    <div className="relative">
      <input
        name={name}
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full rounded-xl px-4 py-3 pl-11 text-sm outline-none
          bg-[#F0F4FA] border-[1.5px] border-[#C8D8EE]
          text-[#1a2e4a] placeholder-[#7A9BBF]
          focus:border-[#3F5E8C] transition-colors
        "
        style={{ fontFamily: "'Cairo', sans-serif" }}
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A9BBF] hover:text-[#3F5E8C] transition-colors bg-transparent border-none cursor-pointer"
      >
        <EyeIcon open={show} />
      </button>
    </div>
  </div>
);

/* ── Info row ── */
const InfoRow = ({ label, value }) => (
  <div className="flex flex-col gap-1">
    <span className="text-xs font-semibold text-[#7A9BBF] uppercase tracking-wide">{label}</span>
    <span className="text-sm font-medium text-[#1a2e4a]">{value ?? "—"}</span>
  </div>
);

const Settings = () => {
  const {
    profile,
    profileLoading,
    profileError,
    passForm,
    passLoading,
    passError,
    passSuccess,
    showPass,
    toggleShow,
    handlePassChange,
    handlePassSubmit,
  } = useSettings();

  if (profileLoading) return <Loading />;

  return (
    <div
      dir="rtl"
      className="flex flex-col gap-6 max-w-3xl mx-auto"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {/* ── Page title ── */}
      <div>
        <h2 className="text-xl font-bold text-[#1a2e4a]">الإعدادات</h2>
        <p className="text-sm text-[#7A9BBF] mt-0.5">إدارة حسابك وكلمة المرور</p>
      </div>

      {/* ── Profile error ── */}
      {profileError && (
        <div className="px-4 py-3 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
          {profileError}
        </div>
      )}

      {/* ── Profile card ── */}
      {profile && (
        <div className="bg-white border border-[#C8D8EE] rounded-2xl shadow-[0_2px_12px_rgba(63,94,140,0.08)] overflow-hidden">
          {/* Card header */}
          <div className="px-6 py-4 border-b border-[#C8D8EE] bg-[#F0F4FA]">
            <h3 className="text-base font-bold text-[#1a2e4a]">الملف الشخصي</h3>
          </div>

          {/* Avatar + name */}
          <div className="px-6 py-5 flex items-center gap-4 border-b border-[#E8EFF8]">
            <div className="w-16 h-16 rounded-full bg-[#3F5E8C] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {profile.fullName?.[0] ?? "؟"}
            </div>
            <div>
              <p className="text-lg font-bold text-[#1a2e4a]">{profile.fullName}</p>
              <p className="text-sm text-[#7A9BBF]">{profile.email}</p>
              <span className="mt-1 inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E8EFF8] text-[#3F5E8C]">
                {profile.role === "Admin" ? "مدير" : profile.role}
              </span>
            </div>
          </div>

          {/* Details grid */}
          <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-3 gap-5">
            
            <InfoRow
              label="حالة البريد"
              value={
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  profile.isEmailVerified
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-500"
                }`}>
                  {profile.isEmailVerified ? "مفعّل" : "غير مفعّل"}
                </span>
              }
            />
            <InfoRow
              label="تاريخ التسجيل"
              value={new Date(profile.createdAt).toLocaleDateString("ar-EG")}
            />
          </div>
        </div>
      )}

      {/* ── Change password card ── */}
      <div className="bg-white border border-[#C8D8EE] rounded-2xl shadow-[0_2px_12px_rgba(63,94,140,0.08)] overflow-hidden">
        {/* Card header */}
        <div className="px-6 py-4 border-b border-[#C8D8EE] bg-[#F0F4FA]">
          <h3 className="text-base font-bold text-[#1a2e4a]">تغيير كلمة المرور</h3>
        </div>

        <form onSubmit={handlePassSubmit} className="px-6 py-5 flex flex-col gap-4">
          <PasswordField
            label="كلمة المرور الحالية"
            name="oldPassword"
            value={passForm.oldPassword}
            onChange={handlePassChange}
            show={showPass.current}
            onToggle={() => toggleShow("current")}
            placeholder="أدخل كلمة المرور الحالية"
          />
          <PasswordField
            label="كلمة المرور الجديدة"
            name="newPassword"
            value={passForm.newPassword}
            onChange={handlePassChange}
            show={showPass.new}
            onToggle={() => toggleShow("new")}
            placeholder="أدخل كلمة المرور الجديدة"
          />
          <PasswordField
            label="تأكيد كلمة المرور الجديدة"
            name="confirmPassword"
            value={passForm.confirmPassword}
            onChange={handlePassChange}
            show={showPass.confirm}
            onToggle={() => toggleShow("confirm")}
            placeholder="أعد إدخال كلمة المرور الجديدة"
          />

          {/* Error */}
          {passError && (
            <div className="px-4 py-2.5 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200 text-center">
              {passError}
            </div>
          )}

          {/* Success */}
          {passSuccess && (
            <div className="px-4 py-2.5 rounded-xl text-sm text-green-600 bg-green-50 border border-green-200 text-center">
              {passSuccess}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={passLoading}
            className="
              w-full py-3 rounded-xl text-white font-bold text-sm
              bg-[#3F5E8C] hover:bg-[#2d4569]
              shadow-[0_4px_14px_rgba(63,94,140,0.3)]
              transition-colors duration-150 border-none
              disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer mt-1
            "
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            {passLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
                جاري الحفظ...
              </span>
            ) : (
              "حفظ كلمة المرور"
            )}
          </button>
        </form>
      </div>

    </div>
  );
};

export default Settings;
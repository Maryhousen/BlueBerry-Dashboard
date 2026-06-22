import { useState, useEffect } from "react";
import { getProfile, changePassword } from "../services/SettingsService";

const useSettings = () => {
  /* ── Profile ── */
  const [profile, setProfile]               = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError]     = useState("");

  /* ── Password ── */
  const [passForm, setPassForm] = useState({
    oldPassword:     "",
    newPassword:     "",
    confirmPassword: "",
  });
  const [passLoading, setPassLoading] = useState(false);
  const [passError, setPassError]     = useState("");
  const [passSuccess, setPassSuccess] = useState("");
  const [showPass, setShowPass]       = useState({
    current: false,
    new:     false,
    confirm: false,
  });

  /* ── Fetch profile ── */
  useEffect(() => {
    const fetchProfile = async () => {
      setProfileLoading(true);
      setProfileError("");
      try {
        const res = await getProfile();
        setProfile(res.data?.Data);
      } catch {
        setProfileError("حدث خطأ أثناء تحميل بيانات الملف الشخصي");
      } finally {
        setProfileLoading(false);
      }
    };
    fetchProfile();
  }, []);

  /* ── Password handlers ── */
  const handlePassChange = (e) =>
    setPassForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const toggleShow = (field) =>
    setShowPass((prev) => ({ ...prev, [field]: !prev[field] }));

  const handlePassSubmit = async (e) => {
    e.preventDefault();
    setPassError("");
    setPassSuccess("");

    if (!passForm.oldPassword || !passForm.newPassword || !passForm.confirmPassword) {
      setPassError("من فضلك أدخل جميع الحقول");
      return;
    }
    if (passForm.newPassword !== passForm.confirmPassword) {
      setPassError("كلمة المرور الجديدة وتأكيدها غير متطابقين");
      return;
    }
    if (passForm.newPassword.length < 6) {
      setPassError("كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    setPassLoading(true);
    try {
      await changePassword(passForm);
      setPassSuccess("تم تغيير كلمة المرور بنجاح ✅");
      setPassForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPassError(
        err?.response?.data?.Message ||
        err?.response?.data?.message ||
        "حدث خطأ أثناء تغيير كلمة المرور"
      );
    } finally {
      setPassLoading(false);
    }
  };

  return {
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
  };
};

export default useSettings;
import { useState, useEffect } from "react";
import { HiXMark } from "react-icons/hi2";

const UserModal = ({ isOpen, onClose, onSubmit, initialData, isEditing }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "زبون",
    password: "",
    confirmPassword: "",
  });   
  const [serverError, setServerError] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName: initialData.fullName || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        role: initialData.role || "زبون",
        password: "",
        confirmPassword: "",
      });
    } else {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        role: "زبون",
        password: "",
        confirmPassword: "",
      });
    }
    setErrors({});
    setServerError("");
  }, [isOpen, initialData]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "الاسم الكامل مطلوب";
    }

    if (!formData.email.trim()) {
      newErrors.email = "البريد الإلكتروني مطلوب";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "البريد الإلكتروني غير صحيح";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "رقم الهاتف مطلوب";
    }

    if (!isEditing) {
      if (!formData.password) {
        newErrors.password = "كلمة المرور مطلوبة";
      } else if (formData.password.length < 6) {
        newErrors.password = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
      }
    } else if (formData.password && formData.password.length < 6) {
      newErrors.password = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
    }

    if (isEditing && formData.password && !formData.confirmPassword) {
      newErrors.confirmPassword = "تأكيد كلمة المرور مطلوب";
    } else if (
      isEditing &&
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = "كلمتا المرور غير متطابقتين";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsSubmitting(true);
  
  setServerError("");

  try {
  const dataToSubmit = isEditing
    ? {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        ...(formData.password
          ? {
              password: formData.password,
              confirmPassword: formData.confirmPassword,
            }
          : {}),
      }
    : formData;

    await onSubmit(dataToSubmit);
    // لو نجح، الموديل هيتقفل من جوه onSubmit (Customers.jsx)
  } catch (err) {
    const backendErrors = err?.response?.data?.Data;

    if (Array.isArray(backendErrors) && backendErrors.length > 0) {
      // اعرض كل الرسايل تحت بعض، أو وزعها على الحقول
      const fieldErrors = {};
      const messages = [];

      backendErrors.forEach((item) => {
        messages.push(item.message);
        if (item.field) {
          fieldErrors[item.field] = fieldErrors[item.field]
            ? `${fieldErrors[item.field]} - ${item.message}`
            : item.message;
        }
      });

      setErrors((prev) => ({ ...prev, ...fieldErrors }));
      setServerError(messages.join(" | "));
    } else {
      setServerError(
        err?.response?.data?.Message || "حدث خطأ غير متوقع، حاول مرة أخرى"
      );
    }
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          style={{ fontFamily: "'Cairo', sans-serif" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
                {serverError && (
                    <div className="mx-6 mt-4 px-4 py-3 rounded-lg text-sm text-red-600 bg-red-50 border border-red-200">
                        {serverError}
                    </div>
                    )}
            {/* ── Header ── */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-[#1a2e4a]">
                {isEditing ? "تعديل المستخدم" : "إضافة مستخدم جديد"}
              </h2>
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <HiXMark className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* ── Form ── */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-lg border transition-colors text-sm ${
                    errors.fullName
                      ? "border-red-300 bg-red-50 focus:ring-red-200"
                      : "border-gray-200 bg-gray-50 focus:ring-blue-200"
                  } focus:outline-none focus:ring-2`}
                  placeholder="أدخل الاسم الكامل"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isEditing}
                  className={`w-full px-4 py-2.5 rounded-lg border transition-colors text-sm ${
                    errors.email
                      ? "border-red-300 bg-red-50 focus:ring-red-200"
                      : "border-gray-200 bg-gray-50 focus:ring-blue-200"
                  } focus:outline-none focus:ring-2 ${
                    isEditing ? "cursor-not-allowed opacity-60" : ""
                  }`}
                  placeholder="أدخل البريد الإلكتروني"
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                )}
                {isEditing && (
                  <p className="text-xs text-gray-500 mt-1">لا يمكن تعديل البريد الإلكتروني</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-lg border transition-colors text-sm ${
                    errors.phone
                      ? "border-red-300 bg-red-50 focus:ring-red-200"
                      : "border-gray-200 bg-gray-50 focus:ring-blue-200"
                  } focus:outline-none focus:ring-2`}
                  placeholder="أدخل رقم الهاتف"
                />
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                  الدور
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-blue-200 focus:outline-none text-sm text-[#1a2e4a]"
                >
                  <option value="زبون">زبون</option>
                  <option value="مشرف">مشرف</option>
                  <option value="أدمن">أدمن</option>
                  <option value="موظف توصيل">موظف توصيل</option>
                </select>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-lg border transition-colors text-sm ${
                    errors.password
                      ? "border-red-300 bg-red-50 focus:ring-red-200"
                      : "border-gray-200 bg-gray-50 focus:ring-blue-200"
                  } focus:outline-none focus:ring-2`}
                  placeholder={
                    isEditing
                      ? "اتركه فارغًا إذا كنت لا تريد تغيير كلمة المرور"
                      : "أدخل كلمة المرور (6 أحرف على الأقل)"
                  }
                />
                {errors.password && (
                  <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                )}
                {isEditing && (
                  <p className="text-xs text-gray-500 mt-1">
                    اترك الحقل فارغًا للاحتفاظ بكلمة المرور الحالية
                  </p>
                )}
              </div>

              {isEditing && (
                <div>
                  <label className="block text-sm font-semibold text-[#1a2e4a] mb-2">
                    تأكيد كلمة المرور الجديدة
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-lg border transition-colors text-sm ${
                      errors.confirmPassword
                        ? "border-red-300 bg-red-50 focus:ring-red-200"
                        : "border-gray-200 bg-gray-50 focus:ring-blue-200"
                    } focus:outline-none focus:ring-2`}
                    placeholder="أعد إدخال كلمة المرور الجديدة"
                  />
                  {errors.confirmPassword && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-[#F79800] text-white font-semibold text-sm hover:bg-[#e68900] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting
                    ? "جاري المعالجة..."
                    : isEditing
                    ? "تحديث"
                    : "إضافة"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserModal;
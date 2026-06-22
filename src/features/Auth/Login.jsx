import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/logo.png";

const Login = () => {
  const { login }   = useAuth();
  const navigate    = useNavigate();

  const [form, setForm]         = useState({ identifier: "", password: "" });
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.identifier || !form.password) {
      setError("من فضلك أدخل جميع البيانات");
      return;
    }

    setLoading(true);
    try {
      await login(form.identifier, form.password);
      navigate("/");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "بيانات غير صحيحة، حاول مرة أخرى";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center px-4 bg-[#E8EFF8]"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      <div className="w-full max-w-md rounded-2xl p-8 bg-white border border-[#C8D8EE] shadow-[0_8px_32px_rgba(63,94,140,0.12)]">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="logo" className="w-24 h-24 object-contain mb-3" />
          <h1 className="text-2xl font-bold text-[#1a2e4a]">مرحباً بك</h1>
          <p className="text-sm mt-1 text-[#3F5E8C]">سجّل دخولك للمتابعة</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Identifier */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-[#3F5E8C]">
              البريد الإلكتروني أو رقم الهاتف
            </label>
            <input
              name="identifier"
              type="text"
              value={form.identifier}
              onChange={handleChange}
              placeholder="أدخل البريد أو رقم الهاتف"
              className="w-full rounded-xl px-4 py-3 text-sm outline-none bg-[#F0F4FA] border-[1.5px] border-[#C8D8EE] text-[#1a2e4a] placeholder-[#7A9BBF] focus:border-[#3F5E8C] transition-colors"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-[#3F5E8C]">
              كلمة المرور
            </label>
            <div className="relative">
              <input
                name="password"
                type={showPass ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="أدخل كلمة المرور"
                className="w-full rounded-xl px-4 py-3 pl-11 text-sm outline-none bg-[#F0F4FA] border-[1.5px] border-[#C8D8EE] text-[#1a2e4a] placeholder-[#7A9BBF] focus:border-[#3F5E8C] transition-colors"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A9BBF] hover:text-[#3F5E8C] transition-colors bg-transparent border-none cursor-pointer"
              >
                {showPass ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="text-sm text-center rounded-xl px-4 py-2 bg-red-50 text-red-600 border border-red-200">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-white font-bold text-sm mt-1 bg-[#3F5E8C] hover:bg-[#2d4569] shadow-[0_4px_14px_rgba(63,94,140,0.35)] transition-colors duration-150 border-none disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
                جاري تسجيل الدخول...
              </span>
            ) : "تسجيل الدخول"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;
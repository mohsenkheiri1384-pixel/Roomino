import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
    role: "guest",
    phone: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => setForm({ ...form, [field]: value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      const data = err.response?.data;
      const msg =
        typeof data === "string"
          ? data
          : data
            ? Object.values(data).flat().join(" ")
            : "خطا در ثبت نام";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="bg-gray-300 p-8 rounded-2xl shadow-lg w-full max-w-md border-t-4 border-cyan-900">
        <h1 className="text-2xl font-bold text-cyan-900 text-center mb-6">
          {" "}
          ثبت نام در رومینو
        </h1>
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">نام کاربری</label>
            <input
              className="input-field"
              value={form.username}
              onChange={(e) => handleChange("username", e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">ایمیل</label>
            <input
              type="email"
              className="input-field"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">شماره تماس</label>
            <input
              className="input-field"
              dir="ltr"
              placeholder="09*********"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">نقش</label>
            <select
              className="input-field"
              value={form.role}
              onChange={(e) => handleChange("role", e.target.value)}
            >
              <option value="guest">مهمان</option>
              <option value="host">میزبان</option>
              <option value="both">هردو</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">رمز عبور</label>
            <input
              type="password"
              className="input-field"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              تکرار رمز عبور
            </label>
            <input
              type="password"
              className="input-field"
              value={form.password2}
              onChange={(e) => handleChange("password2", e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full mt-4"
            disabled={loading}
          >
            ثبت نام
          </button>
        </form>
        <p className="text-center text-gray-500 text-sm mt-6">
          حساب دارید؟
          <Link to="/login" className="text-cyan-900 font-bold hover:underline">
            ورود
          </Link>
        </p>
      </div>
    </div>
  );
}

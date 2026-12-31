import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AMENITIES = [
  ["wifi", "وای‌فای"],
  ["parking", "پارکینگ"],
  ["pool", "استخر"],
  ["kitchen", "آشپزخانه"],
  ["ac", "کولر گازی"],
  ["heating", "شوفاژ"],
  ["tv", "تلویزیون"],
  ["washer", "ماشین لباسشویی"],
  ["elevator", "آسانسور"],
];

export default function CreatePropertyPage() {
  const navigate = useNavigate();

  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [provinceId, setProvinceId] = useState("");
  const [cityId, setCityId] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    price_per_night: "",
    max_guests: 2,
    contact_phone: "",
    amenities: [],
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    api
      .get("properties/provinces/")
      .then((r) => setProvinces(r.data.results || r.data));
  }, []);

  useEffect(() => {
    if (!provinceId) {
      setCities([]);
      return;
    }
    api
      .get(`properties/cities/?province=${provinceId}`)
      .then((r) => setCities(r.data.results || r.data));
  }, [provinceId]);

  const toggleAmenity = (key) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(key)
        ? f.amenities.filter((a) => a !== key)
        : [...f.amenities, key],
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImages((prev) => [...prev, file]);
    setPreviews((prev) => [...prev, URL.createObjectURL(file)]);
    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (images.length < 2) {
      setError("حداقل دو تصویر از خانه بارگذاری کنید.");
      return;
    }
    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("city", cityId);
    fd.append("description", form.description);
    fd.append("price_per_night", form.price_per_night);
    fd.append("max_guests", form.max_guests);
    fd.append("contact_phone", form.contact_phone);
    fd.append("amenities", JSON.stringify(form.amenities));
    images.forEach((img) => fd.append("uploaded_images", img));

    setLoading(true);
    try {
      await api.post("properties/", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/explore");
    } catch (err) {
      const msg = err.response?.data;
      setError(typeof msg === "string" ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-cyan-900 mb-6">
        ثبت خانه جدید
      </h1>
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">عنوان آگهی *</label>
          <input
            className="input-field"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">استان *</label>
          <select
            className="input-field"
            value={provinceId}
            onChange={(e) => {
              setProvinceId(e.target.value);
              setCityId("");
              setForm({ ...form });
            }}
            required
          >
            <option value="">انتخاب کنید</option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">شهر *</label>
          <select
            className="input-field"
            value={cityId}
            disabled={!provinceId}
            onChange={(e) => {
              setCityId(e.target.value);
              setForm({ ...form });
            }}
            required
          >
            <option value="">انتخاب کنید</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">توضیحات *</label>
          <textarea
            className="input-field min-h-[100px]"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              قیمت هر شب (تومان) *
            </label>
            <input
              type="number"
              className="input-field"
              value={form.price_per_night}
              onChange={(e) =>
                setForm({ ...form, price_per_night: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              حداکثر مهمان
            </label>
            <input
              type="number"
              min="1"
              className="input-field"
              value={form.max_guests}
              onChange={(e) => setForm({ ...form, max_guests: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            شماره تماس میزبان *
          </label>
          <input
            className="input-field"
            placeholder="09xxxxxxxxx"
            value={form.contact_phone}
            onChange={(e) =>
              setForm({ ...form, contact_phone: e.target.value })
            }
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 ">امکانات</label>
          <div className="flex flex-wrap gap-2">
            {AMENITIES.map(([key, label]) => (
              <button
                type="button"
                key={key}
                onClick={() => toggleAmenity(key)}
                className={
                  form.amenities.includes(key)
                    ? "btn-primary text-sm"
                    : "btn-outline text-sm"
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {/* بخش آپلود عکس ها به صورت جداگانه */}
        <div>
          <label className="block text-sm font-medium mb-1">
            تصاویر خانه (حداقل 2 عکس) *
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full text-sm"
          />
          <p className="text-sm text-gray-500 mt-1">
            {images.length}تصویر انتخاب شده{" "}
            {images.length < 2 && "- حداقل 2 تصویر لازم است"}
          </p>

          {/* پیش نمایش عکس ها با امکان حذف */}
          {previews.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
              {previews.map((src, idx) => (
                <div key={idx} className="relative">
                  <img
                    src="src"
                    alt={`preview ${idx}`}
                    className="w-full h-28 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "در حال ثبت..." : "ثبت آگهی"}
        </button>
      </form>
    </div>
  );
}

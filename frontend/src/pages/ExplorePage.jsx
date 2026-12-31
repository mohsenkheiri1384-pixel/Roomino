import { useEffect, useState } from "react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";

export default function ExplorePage() {
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    province: "",
    city: "",
    search: "",
  });
  useEffect(() => {
    api
      .get("properties/provinces")
      .then((r) => setProvinces(r.data.results || r.data))
      .catch(() => setError("خطا در دریافت استان ها"));
  }, []);

  useEffect(() => {
    if (!filters.province) {
      setCities([]);
      return;
    }
    const prov = provinces.find((p) => p.name === filters.province);
    if (!prov) return;
    api
      .get(`properties/cities/?province=${prov.id}`)
      .then((r) => setCities(r.data.results || r.data));
  }, [filters.province, provinces]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.search) params.append("search", filters.search);
    if (filters.province) params.append("province", filters.province);
    if (filters.city) params.append("city", filters.city);

    const timer = setTimeout(() => {
      api
        .get(`properties/?${params.toString()}`)
        .then((r) => setProperties(r.data.results || r.data))
        .catch(() => setError("خطا در دریافت خانه ها"))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "province" && { city: "" }),
    }));
  };

  return (
    <div>
      <h1 className="text-3xl text-center py-5 font-bold text-cyan-900 mb-6">
        اکسپلور خانه ها
      </h1>
      <div className="bg-white p-4 rounded-2xl shadow-sm mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          className="input-field"
          placeholder="جستجوی عنوان..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
        />
        <select
          className="input-field"
          value={filters.province}
          onChange={(e) => handleChange("province", e.target.value)}
        >
          <option value="">همه استان ها</option>
          {provinces.map((p) => (
            <option key={p.id} value={p.name} >
              {p.name}
            </option>
          ))}
        </select>
        <select
          className="input-field"
          value={filters.city}
          disabled={!filters.province}
          onChange={(e) => handleChange("city", e.target.value)}
        >
          <option>همه شهر ها</option>
          {cities.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
          {error}
        </div>
      )}
      {loading ? (
        <div className="text-center py20 text-gray-500">در حال بارگزاری...</div>
      ) : properties.length === 0 ? (
        <div className="text-center py-20 text-gray-500">خانه ای یافت نشد.</div>
      ) : (
        <div className="properties-grid">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </div>
  );
}

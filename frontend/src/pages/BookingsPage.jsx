import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

const STATUS_LABELS = {
  pending: { t: "در انتظار", c: "bg-yellow-100 text-yellow-800" },
  confirmed: { t: "تایید شده", c: "bg-green-100 text-green-700" },
  rejected: { t: "رد شده", c: "bg-red-100 text-red-700" },
  completed: { t: "پایان یافته", c: "bg-gray-100 text-gray-700" },
  cancelled: { t: "لغو شده", c: "bg-red-100 text-red-700" },
};

export default function BookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    api
      .get("bookings/")
      .then((r) => setBookings(r.data.results || r.data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`bookings/${id}/status/`, { status });
      load();
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.detail || "خطا در تغییر وضعیت");
    }
  };

  const canReview = (b) =>
    b.status === "completed" &&
    !b.has_review &&
    new Date() - new Date(b.end_date) < 24 * 60 * 60 * 1000;

  if (loading)
    return (
      <div className="text-center py-20 text-gray-500">در حال بارگذاری...</div>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-cyan-900 mb-6">رزروهای من</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          هنوز رزروی ندارید.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const status = STATUS_LABELS[b.status] || {
              t: b.status,
              c: "bg-gray-300 text-gray-700",
            };
            return (
              <div key={b.id} className="card p-5 bg-gray-300">
                <div className="flex justify-between flex-wrap gap-3">
                  <div>
                    <h3 className="text-lg font-bold mb-1 text-cyan-900">
                      {b.property_title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {b.start_date} تا {b.end_date} ({b.nights} شب)
                    </p>
                    <p className="text-sm mt-1">مهمان: {b.guest_username}</p>
                  </div>
                  <div className="text-end">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${status.c}`}
                    >
                      {status.t}
                    </span>
                    <p className="text-lg font-bold text-cyan-900 mt-2">
                      <span className="price">
                        {Number(b.total_price).toLocaleString("fa-IR")}
                      </span>{" "}
                      تومان
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 flex-wrap">
                  {b.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(b.id, "confirmed")}
                        className="btn-primary text-sm"
                      >
                        تایید
                      </button>
                      <button
                        onClick={() => updateStatus(b.id, "rejected")}
                        className="btn-danger text-sm"
                      >
                        رد
                      </button>
                    </>
                  )}
                  {b.status === "confirmed" && (
                    <button
                      onClick={() => updateStatus(b.id, "completed")}
                      className="btn-outline text-sm"
                    >
                      پایان قرارداد
                    </button>
                  )}
                  {canReview(b) && (
                    <Link
                      to={`/review/${b.id}`}
                      className="btn-primary text-sm"
                    >
                      ثبت امتیاز
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function ReviewPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("reviews/", {
        booking: Number(bookingId),
        rating: Number(rating),
        comment,
      });
      navigate("/bookings");
    } catch (err) {
      const data = err.response?.data;
      console.log("REVIEW ERROR:", data);
      const msg =
        typeof data === "string"
          ? data
          : data?.non_field_errors?.[0] ||
            data?.booking?.[0] ||
            data?.detail ||
            JSON.stringify(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-primary-dark mb-6 text-center">
        ثبت امتیاز
      </h1>
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 text-center space-y-4">
        <div>
          <label className="block text-sm font-medium mb-3">
            امتیاز خود را انتخاب کنید
          </label>
          <div className="flex justify-center gap-2 text-3xl mb-2" dir="ltr">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                className={`transition ${star <= rating ? "opacity-100 scale-110" : "opacity-30"}`}
              >
                ⭐
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500">{rating} از ۵</p>
        </div>

        <div className="text-start">
          <label className="block text-sm font-medium mb-1">
            نظر (اختیاری)
          </label>
          <textarea
            className="input-field"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
          />
        </div>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "در حال ارسال..." : "ثبت امتیاز"}
        </button>
      </form>
    </div>
  );
}

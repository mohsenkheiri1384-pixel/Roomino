import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { FaStar } from "react-icons/fa6";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-gray-300 shadow-2xl w-full sticky top-0 z-50 shadow-slate-500">
      <div className="w-full px-4 sm:px-8 py-3 flex flex-wrap justify-between items-center gap-3">
        {/* لوگو */}
        <Link
          to="/"
          className="text-3xl md:text-5xl font-extrabold text-cyan-900 m-1 md:m-3"
        >
          Roomino
        </Link>

        {/* لینک‌های اصلی - در موبایل هم نمایش داده می‌شوند */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-6 w-full md:w-auto order-3 md:order-2">
          <Link
            to="/explore"
            className="btn-primary w-32 md:w-48 lg:w-64 h-12 md:h-16 flex justify-center items-center text-base md:text-xl lg:text-2xl"
          >
            Explore
          </Link>

          {user && (
            <Link
              to="/bookings"
              className="btn-primary w-32 md:w-48 lg:w-64 h-12 md:h-16 flex justify-center items-center text-base md:text-xl lg:text-2xl"
            >
              رزرو های من
            </Link>
          )}

          {user && (user.role === "host" || user.role === "both") && (
            <Link
              to="/dashboard/create"
              className="btn-primary w-32 md:w-48 lg:w-64 h-12 md:h-16 flex justify-center items-center text-base md:text-xl lg:text-2xl"
            >
              ثبت خانه
            </Link>
          )}
        </div>

        {/* بخش کاربر / ورود */}
        <div className="flex items-center gap-2 md:gap-3 order-2 md:order-3">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="border flex items-center border-cyan-900 rounded-lg px-2 py-1"
              >
                <span className="text-sm md:text-base">{user.username}</span>
                <span className="text-cyan-900 mx-2 md:mx-4 flex items-center text-sm md:text-base">
                  <FaStar className="mx-0.5" />{" "}
                  {user.average_rating?.toFixed(1) || "-"}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="btn-danger text-sm md:text-base px-3 md:px-5 py-1"
              >
                خروج
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-lg md:text-xl text-cyan-900 bg-gray-300 px-3 py-1 rounded-md font-medium"
              >
                ورود
              </Link>
              <Link
                to="/register"
                className="text-lg md:text-xl text-cyan-900 btn-gold px-3 py-1 rounded-md font-medium"
              >
                ثبت نام
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {FaStar} from "react-icons/fa6"
import {CiCalendar} from 'react-icons/ci'
import {TbHomeSearch,TbHomePlus} from 'react-icons/tb'
import {IoMdAlert} from 'react-icons/io'

export default function DashboardPage() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-cyan-900 mb-8">داشبورد</h1>

      <div className="card p-6 mb-8 bg-gray-200 hover:bg-gray-300">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="w-16 h-16 rounded-full bg-gray-400 text-cyan-900 flex items-center justify-center text-2xl font-bold">
            {user.username[0].toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold">{user.username}</h2>
            <p className="text-sm text-gray-500">
              {user.role === "host"
                ? "میزبان"
                : user.role === "both"
                  ? "میزبان و مهمان"
                  : "مهمان"}
              {" · "}<FaStar className="text-cyan-900 mx-0.5 " /> {user.average_rating?.toFixed(1) || "—"} (
              {user.rating_count} نظر)
            </p>
          </div>
          <span
            className={` ms-auto text-sm font-bold px-3 py-1 rounded-full ${
              user.is_verified
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {user.is_verified ? " احراز هویت شده" :" احراز هویت نشده"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/bookings" className="bg-gray-200 hover:bg-gray-300 card p-6 text-center ">
          <div className="text-4xl mb-2 flex flex-col items-center"><CiCalendar className="text-cyan-900 text-5xl "/></div>
          <h3 className="font-bold text-cyan-900">رزروهای من</h3>
        </Link>
        {(user.role === "host" || user.role === "both") && (
          <Link to="/dashboard/create" className="bg-gray-200 hover:bg-gray-300 card p-6 text-center text-cyan-900">
            <div className="text-4xl mb-2 flex flex-col items-center"><TbHomePlus className="text-5xl"/></div>
            <h3 className="font-bold">ثبت خانه جدید</h3>
          </Link>
        )}
        <Link to="/explore" className="card p-6 bg-gray-200 hover:bg-gray-300 text-center text-cyan-900">
          <div className="text-4xl mb-2 flex flex-col items-center gap-3"><TbHomeSearch className="text-5xl" /></div>
          <h3 className="font-bold">جستجوی خانه</h3>
        </Link>
      </div>
    </div>
  );
}

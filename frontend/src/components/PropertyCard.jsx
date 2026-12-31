import { Link } from "react-router-dom";
import {FaStar} from 'react-icons/fa6'

export default function PropertyCard({ property }) {
  const cover =
    property.images?.find((i) => i.is_cover) || property.images?.[0];

  return (
    <Link to={`/property/${property.id}`} className="card">
      <div className="relative ">
        {cover ? (
          <img
            src={cover.image}
            alt={property.title}
            className="w-full h-52 object-cover "
          />
        ) : (
          <div className="w-full h-52 bg-gray-100  flex items-center justify-center text-gray-400 ">
            بدون تصویر
          </div>
        )}
        <span className="absolute top-3 right-3  text-cyan-900 text-xs font-bold px-2 py-1 rounded-full">
          {property.city_name}
        </span>
      </div>

      <div className="p-4 bg-gray-300">
        <h3 className="text-lg  font-bold text-cyan-900  truncate">
          {property.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1 ">{property.city_name}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-cyan-900  font-bold">
            <span className="price ">
              {Number(property.price_per_night).toLocaleString("fa-IR")}
            </span>{" "}
            تومان / شب
          </span>
          <span className="text-cyan-900 text-xs font-bold px-2 py-1 rounded-full">
            <FaStar className="mx-0.5 text-cyan-900"/> {property.host_rating?.toFixed(1) || "-"}
          </span>
        </div>
      </div>
    </Link>
  );
}

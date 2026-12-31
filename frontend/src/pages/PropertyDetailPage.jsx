import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import {FaPhone,FaArrowLeft,FaArrowRight} from 'react-icons/fa'
import {FaPeopleGroup,FaStar,FaLocationDot} from 'react-icons/fa6'

const AMENITY_LABELS = {
  wifi: 'وای‌فای', parking: 'پارکینگ', pool: 'استخر',
  kitchen: 'آشپزخانه', ac: 'کولر گازی', heating: 'شوفاژ',
  tv: 'تلویزیون', washer: 'ماشین لباسشویی', elevator: 'آسانسور',
};

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [bookingMsg, setBookingMsg] = useState('');
  const [bookingErr, setBookingErr] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false); // وضعیت باز بودن مودال تمام‌صفحه

  useEffect(() => {
    api.get(`properties/${id}/`)
      .then((r) => setProperty(r.data))
      .catch(() => setError('خانه یافت نشد'))
      .finally(() => setLoading(false));
  }, [id]);

  // بستن مودال با کلید Escape و جابه‌جایی با فلش‌های کیبورد
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const nights = startDate && endDate
    ? Math.max(0, Math.ceil((new Date(endDate) - new Date(startDate)) / 86400000))
    : 0;
  const total = nights * Number(property?.price_per_night || 0);
  const fee = Math.round(total * 0.05);

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingErr(''); setBookingMsg('');
    if (!user) { navigate('/login'); return; }
    try {
      await api.post('bookings/', {
        property: property.id,
        start_date: startDate,
        end_date: endDate,
      });
      setBookingMsg('درخواست شما ثبت شد و در انتظار تایید میزبان است.');
    } catch (err) {
      const msg = err.response?.data;
      setBookingErr(
        typeof msg === 'string' ? msg
          : msg?.non_field_errors?.[0] || msg?.detail || 'خطا در ثبت درخواست'
      );
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-500">در حال بارگذاری...</div>;
  if (error) return <div className="bg-red-50 text-red-600 p-4 rounded-lg m-4">{error}</div>;
  if (!property) return null;

  const images = property.images || [];
  const hasImages = images.length > 0;

  const nextImage = () => {
    if (!images.length) return;
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    if (!images.length) return;
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-cyan-900 mb-3">{property.title}</h1>

      <div className="flex flex-wrap gap-4 text-gray-600 text-sm mb-6">
        <span><FaLocationDot className='text-cyan-900'/> {property.city_name}، {property.province_name}</span>
        <span className='text-cyan-900'><FaStar className='text-cyan-900 mx-0.5' /> {property.host_rating?.toFixed(1) || '—'} ({property.host_username})</span>
      </div>

      {/* ─── گالری تصاویر ─── */}
      <div className="mb-8">
        {hasImages ? (
          <>
            <div className="relative w-full h-80 md:h-[450px] bg-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src={images[currentImageIndex].image}
                alt={`${property.title} ${currentImageIndex + 1}`}
                onClick={() => setLightboxOpen(true)}
                className="w-full h-full object-cover cursor-zoom-in"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    className="absolute top-1/2 -translate-y-1/2 right-3 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition"
                  >
                  <FaArrowRight/>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    className="absolute top-1/2 -translate-y-1/2 left-3 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition"
                  >
                    <FaArrowLeft/>
                  </button>
                </>
              )}

              <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                {currentImageIndex + 1} / {images.length}
              </div>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition ${
                      idx === currentImageIndex ? 'border-cyan-900' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.image}
                      alt={`thumb ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-80 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
            بدون تصویر
          </div>
        )}
      </div>

      {/* ─── لایت‌باکس (نمایش عکس در سایز اصلی) ─── */}
      {lightboxOpen && hasImages && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          {/* دکمه بستن */}
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white bg-black/60 hover:bg-black/80 w-10 h-10 rounded-full flex items-center justify-center text-xl"
          >
            ✕
          </button>

          {/* تصویر در سایز اصلی */}
          <img
            src={images[currentImageIndex].image}
            alt={`${property.title} ${currentImageIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />

          {/* فلش‌های جابه‌جایی در لایت‌باکس */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute top-1/2 -translate-y-1/2 right-4 bg-black/60 hover:bg-black/80 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              >
                <FaArrowRight/>
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute top-1/2 -translate-y-1/2 left-4 bg-black/60 hover:bg-black/80 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              >
                <FaArrowLeft/>
              </button>
            </>
          )}

          {/* شمارنده در لایت‌باکس */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-4 py-1 rounded-full">
            {currentImageIndex + 1} / {images.length}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-3 text-cyan-900">توضیحات</h2>
          <p className="text-gray-600 leading-8 mb-8">{property.description}</p>

          <h2 className="text-xl font-bold mb-3 text-cyan-900">امکانات</h2>
          <div className="flex flex-wrap gap-2">
            {property.amenities?.map((a) => (
              <span key={a} className="bg-primary-soft text-cyan-900 text-sm font-bold px-3 py-1 rounded-full">
                {AMENITY_LABELS[a] || a}
              </span>
            ))}
          </div>
        </div>

        <div className="card p-6 h-fit lg:sticky lg:top-24">
          <p className="text-2xl font-bold text-cyan-900 mb-1">
            <span className="price">{Number(property.price_per_night).toLocaleString('fa-IR')}</span> تومان / شب
          </p>
          <p className="text-sm text-gray-500 mb-4"><FaPeopleGroup className='text-black text-3xl' /> حداکثر {property.max_guests} مهمان</p>

          <div className=" bg-gray-300 p-3 rounded-lg mb-4 text-sm">
             <FaPhone> تماس میزبان:</FaPhone> <span  className="price font-bold" > {property.contact_phone} </span>
          </div>

          <form onSubmit={handleBook}>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1">تاریخ ورود</label>
              <input type="date" className="input-field" value={startDate}
                onChange={(e) => setStartDate(e.target.value)} required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">تاریخ خروج</label>
              <input type="date" className="input-field" value={endDate}
                onChange={(e) => setEndDate(e.target.value)} min={startDate} required />
            </div>

            {nights > 0 && (
              <div className="bg-gray-50 p-3 rounded-lg mb-4 text-sm space-y-1">
                <div className="flex justify-between">
                  <span>{nights} شب × {Number(property.price_per_night).toLocaleString('fa-IR')}</span>
                  <span className="price">{total.toLocaleString('fa-IR')}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>کمیسیون (۵٪)</span>
                  <span className="price">{fee.toLocaleString('fa-IR')}</span>
                </div>
                <hr className="my-2 border-dashed" />
                <div className="flex justify-between font-bold text-cyan-900">
                  <span>مجموع</span>
                  <span className="price">{(total + fee).toLocaleString('fa-IR')}</span>
                </div>
              </div>
            )}

            {bookingMsg && <div className="bg-green-50 text-cyan-900 p-3 rounded-lg mb-3 text-sm">{bookingMsg}</div>}
            {bookingErr && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-3 text-sm">{bookingErr}</div>}

            {!user && (
              <p className="text-sm text-red-500 mb-3">
                برای درخواست اجاره باید <Link to="/login" className="underline">وارد شوید</Link>.
              </p>
            )}

            <button type="submit" className="btn-primary w-full" disabled={!user}>
              درخواست اجاره
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
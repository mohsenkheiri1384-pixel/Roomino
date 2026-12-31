import { Link } from 'react-router-dom';
import { FaHome, FaShieldAlt, FaHeart, FaSearch } from 'react-icons/fa';
import { MdOutlineExplore } from 'react-icons/md';

export default function HomePage() {
  const features = [
    {
      title: 'تنوع بالا',
      desc: 'هزاران خانه در سراسر کشور',
      icon: <FaHome className="text-5xl text-cyan-900 mx-auto mb-4" />,
    },
    {
      title: 'امنیت',
      desc: 'میزبان‌های احراز هویت شده',
      icon: <FaShieldAlt className="text-5xl text-cyan-900 mx-auto mb-4" />,
    },
    {
      title: 'قیمت منصفانه',
      desc: 'بدون هزینه پنهان',
      icon: <FaHeart className="text-5xl text-cyan-900 mx-auto mb-4" />,
    },
  ];

  return (
    <div className='bg'>
      {/* بخش هیرو */}
      <section className="hero-bg sm:flex flex-col items-center md:items-end mx">
        <div className="max-w-3xl bg text-white text-center mx-7">
          <h1 className="text-4xl text-gray-100 md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            خانه‌ای برای هر سفر
          </h1>
          <p className="text-lg md:text-2xl text-gray-100 mb-8 drop-shadow">
            در هر شهر و محله‌ای که هستی، یه خونه با صفا پیدا کن
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 bg-cyan-900 rounded-lg hover:bg-black duration-500 text-lg px-8 py-3 shadow-lg"
          >
            <FaSearch />
            جستجوی خانه‌ها
          </Link>
        </div>
      </section>

      {/* بخش ویژگی‌ها */}
      <section className="max-w-6xl mx-auto py-16 px-4  ">
        <h2 className="text-3xl font-bold text-center text-cyan-900 mb-12">
          چرا رومینو ؟
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          {features.map((item, i) => (
            <div
              key={i}
              className="card bg-gray-200 p-8 text-center border-t-4 border-cyan-900"
            >
              {item.icon}
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
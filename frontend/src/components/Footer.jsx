export default function Footer() {
  return (
    <footer className="bg-gray-300 shadow-[0_-25px_50px_-12px_rgb(100_116_139/.7)] text-cyan-900 py-5 text-center mt-16 bottom-0 z-50   ">
      <p className="text-sm">
        {new Date().getFullYear()} Roomino - تمامی حقوق محفوظ است .
      </p>
      <p className="text-xs mt-2 text-gray-500"> برای راحتی مسافران :)</p>
    </footer>
  );
}

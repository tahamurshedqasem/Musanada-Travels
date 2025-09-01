"use client";
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-gradient-to-r from-black via-gray-900 to-emerald-900 text-white py-10 mt-16"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo + Description */}
        <div>
          <h2 className="text-2xl font-extrabold text-yellow-400 mb-3">
            مساندة للسفر
          </h2>
          <p className="text-gray-300 leading-relaxed">
            نوفر لك أفضل الوجهات السياحية والخدمات المميزة لتجعل رحلتك تجربة لا
            تُنسى.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-400">
            روابط سريعة
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="/destinations" className="hover:text-yellow-400">
                الوجهات السياحية
              </Link>
            </li>
            <li>
              <Link href="/cities" className="hover:text-yellow-400">
                المدن السياحية
              </Link>
            </li>
            <li>
              <Link href="/offers" className="hover:text-yellow-400">
                العروض السياحية
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-yellow-400">
                خدماتنا
              </Link>
            </li>
            <li>
              <Link href="/#about" className="hover:text-yellow-400">
                عن الشركة
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-400">
            تواصل معنا
          </h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full"
            >
              <FaFacebookF size={18} />
            </a>
            <a
              href="#"
              className="bg-sky-500 hover:bg-sky-600 p-3 rounded-full"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="#"
              className="bg-green-500 hover:bg-green-600 p-3 rounded-full"
            >
              <FaWhatsapp size={18} />
            </a>
            <a
              href="#"
              className="bg-pink-600 hover:bg-pink-700 p-3 rounded-full"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="#"
              className="bg-red-600 hover:bg-red-700 p-3 rounded-full"
            >
              <FaYoutube size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} مساندة للسفر - جميع الحقوق محفوظة
      </div>
    </footer>
  );
}

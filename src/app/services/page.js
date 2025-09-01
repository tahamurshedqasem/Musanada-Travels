"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaHotel,
  FaPlane,
  FaBus,
  FaUmbrellaBeach,
  FaGlobe,
} from "react-icons/fa";

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      slug: "hotel-booking",
      title: "حجوزات الفنادق",
      description:
        "أفضل العروض على الفنادق والمنتجعات العالمية مع خيارات تناسب جميع الميزانيات.",
      icon: <FaHotel size={45} className="text-yellow-500" />,
    },
    {
      id: 2,
      slug: "flight-tickets",
      title: "تذاكر الطيران",
      description:
        "حجز تذاكر الطيران بأفضل الأسعار مع شركات الطيران العالمية وخيارات متعددة.",
      icon: <FaPlane size={45} className="text-blue-500" />,
    },
    {
      id: 3,
      slug: "transportation",
      title: "النقل والمواصلات",
      description:
        "خدمات نقل مريحة وآمنة من المطار وإلى الفنادق والوجهات السياحية.",
      icon: <FaBus size={45} className="text-green-500" />,
    },
    {
      id: 4,
      slug: "tours",
      title: "الرحلات السياحية",
      description:
        "تنظيم جولات سياحية لزيارة أبرز المعالم التاريخية والثقافية والطبيعية.",
      icon: <FaUmbrellaBeach size={45} className="text-pink-500" />,
    },
    {
      id: 5,
      slug: "visa",
      title: "الفيزا والسفر",
      description: "خدمات متكاملة لاستخراج التأشيرات السياحية بسرعة وسهولة.",
      icon: <FaGlobe size={45} className="text-purple-500" />,
    },
  ];

  return (
    <section
      className="min-h-screen bg-gray-100 py-16 px-6 font-[Tajawal]"
      dir="rtl"
    >
      {/* العنوان الرئيسي */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl font-bold text-center text-yellow-500 mb-12"
      >
        خدماتنا السياحية
      </motion.h1>

      {/* قائمة الخدمات */}
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition"
          >
            {/* أيقونة */}
            <div className="mb-6 flex justify-center">{service.icon}</div>

            {/* العنوان */}
            <h2 className="text-2xl font-semibold mb-4">{service.title}</h2>

            {/* الوصف */}
            <p className="text-gray-600 mb-6">{service.description}</p>

            {/* زر المزيد */}
            <Link
              href={`/services/${service.slug}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md shadow-md transition"
            >
              المزيد من التفاصيل
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

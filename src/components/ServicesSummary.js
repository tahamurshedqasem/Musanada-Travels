"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaHotel, FaPlane, FaBus, FaUmbrellaBeach } from "react-icons/fa";

export default function ServicesSummary() {
  const services = [
    {
      id: 1,
      title: "حجوزات الفنادق",
      description:
        "أفضل العروض على الفنادق والمنتجعات العالمية. نوفر خيارات متنوعة تناسب جميع الأذواق والميزانيات مع إمكانية الإلغاء المجاني.",
      icon: <FaHotel size={40} className="text-yellow-500" />,
    },
    {
      id: 2,
      title: "تذاكر الطيران",
      description:
        "حجز رحلات الطيران بأفضل الأسعار مع شركات الطيران الكبرى. دعم كامل لاختيار المقاعد والوجبات والعروض الخاصة.",
      icon: <FaPlane size={40} className="text-blue-500" />,
    },
    {
      id: 3,
      title: "النقل والمواصلات",
      description:
        "خدمات نقل مريحة من المطار وإلى الفنادق والوجهات السياحية مع سيارات خاصة أو باصات حديثة.",
      icon: <FaBus size={40} className="text-green-500" />,
    },
    {
      id: 4,
      title: "الرحلات السياحية",
      description:
        "تنظيم جولات سياحية مميزة لزيارة أبرز المعالم التاريخية والثقافية والطبيعية مع مرشدين متخصصين.",
      icon: <FaUmbrellaBeach size={40} className="text-pink-500" />,
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % services.length);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section className="bg-gray-50 py-16 px-6 font-[Tajawal]" dir="rtl">
      {/* العنوان */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center text-yellow-500 mb-10"
      >
        خدماتنا السياحية
      </motion.h2>

      {/* ملخص الخدمات */}
      <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition"
          >
            <div className="mb-4 flex justify-center">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {service.description}
            </p>
            <button
              onClick={() => setSelectedIndex(i)}
              className="text-red-600 hover:underline font-medium"
            >
              عرض التفاصيل
            </button>
          </motion.div>
        ))}
      </div>

      {/* زر عرض جميع الخدمات */}
      <div className="text-center mt-10">
        <Link
          href="/services"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md shadow-md text-lg transition"
        >
          عرض جميع الخدمات
        </Link>
      </div>

      {/* ✅ Modal نافذة منبثقة مع تنقل */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-8 relative text-center"
            >
              {/* زر إغلاق */}
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3 left-3 text-gray-500 hover:text-red-600 text-xl"
              >
                ✕
              </button>

              {/* المحتوى */}
              <div className="flex flex-col items-center">
                <div className="mb-4">{services[selectedIndex].icon}</div>
                <h3 className="text-2xl font-bold mb-4">
                  {services[selectedIndex].title}
                </h3>
                <p className="text-gray-700 mb-6">
                  {services[selectedIndex].description}
                </p>
                <a
                  href="/services"
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-md shadow-md"
                >
                  المزيد عن الخدمات
                </a>
              </div>

              {/* أزرار التنقل */}
              <div className="flex justify-between mt-8">
                <button
                  onClick={handlePrev}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md"
                >
                  ‹ السابق
                </button>
                <button
                  onClick={handleNext}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md"
                >
                  التالي ›
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

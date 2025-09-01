"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaPlane,
  FaHotel,
  FaCamera,
  FaMapMarkedAlt,
  FaFlag,
  FaMoneyBill,
  FaList,
} from "react-icons/fa";

export default function OffersPage() {
  const [destinationFilter, setDestinationFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("asc");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const offers = [
    {
      id: 1,
      title: "بكج شهر عسل رومانسي في ماليزيا 7 ليالي",
      days: 7,
      price: 2733,
      country: "ماليزيا",
      category: "honeymoon",
      plan: "كوالالمبور (5 ليالي) + جزيرة لنكاوي (2 ليالي)",
      image: "/offers/malaysia.png",
    },
    {
      id: 2,
      title: "بكج فاخر لشهر العسل في ماليزيا بأسعار مميزة 9 ليالي",
      days: 9,
      price: 2868,
      country: "ماليزيا",
      category: "honeymoon",
      plan: "كوالالمبور (4 ليالي) + لنكاوي (3 ليالي) + بينانج (2 ليالي)",
      image: "/offers/malaysia2.png",
    },
    {
      id: 3,
      title: "رحلة عائلية إلى تركيا 10 أيام",
      days: 10,
      price: 3500,
      country: "تركيا",
      category: "family",
      plan: "إسطنبول (5 ليالي) + أنطاليا (5 ليالي)",
      image: "/offers/turkey.png",
    },
    {
      id: 4,
      title: "بكج فاخر في دبي 5 أيام",
      days: 5,
      price: 4200,
      country: "الإمارات",
      category: "luxury",
      plan: "دبي (5 ليالي) مع جولات سياحية",
      image: "/offers/dubai.png",
    },
  ];

  // ✅ فلترة
  const filteredOffers = offers
    .filter((offer) =>
      destinationFilter === "all" ? true : offer.country === destinationFilter
    )
    .filter((offer) =>
      categoryFilter === "all" ? true : offer.category === categoryFilter
    )
    .sort((a, b) =>
      priceFilter === "asc" ? a.price - b.price : b.price - a.price
    );

  return (
    <section className="min-h-screen bg-gray-100 font-[Tajawal]" dir="rtl" mt-10>
      {/* ✅ رأس الصفحة + الفلترة */}
      <div
        className="relative h-72 bg-cover bg-center flex items-center justify-center mt-10"
        style={{ backgroundImage: "url('/offers/header.png')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 w-full max-w-6xl px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 text-center mb-6">
            اختر رحلتك
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* فلتر الوجهة */}
            <div className="flex items-center bg-[#0d2235] text-white px-4 py-3 rounded-md">
              <FaFlag className="ml-2 text-yellow-400" />
              <select
                value={destinationFilter}
                onChange={(e) => setDestinationFilter(e.target.value)}
                className="bg-[#0d2235] text-white w-full outline-none"
              >
                <option value="all">اختر وجهتك</option>
                <option value="ماليزيا">ماليزيا</option>
                <option value="تركيا">تركيا</option>
                <option value="الإمارات">الإمارات</option>
                <option value="مصر">مصر</option>
                <option value="المغرب">المغرب</option>
              </select>
            </div>

            {/* فلتر النوع */}
            <div className="flex items-center bg-[#0d2235] text-white px-4 py-3 rounded-md">
              <FaList className="ml-2 text-yellow-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-[#0d2235] text-white w-full outline-none"
              >
                <option value="all">متنوعة</option>
                <option value="honeymoon">شهر عسل</option>
                <option value="family">عائلات</option>
                <option value="luxury">فاخر</option>
              </select>
            </div>

            {/* فلتر السعر */}
            <div className="flex items-center bg-[#0d2235] text-white px-4 py-3 rounded-md">
              <FaMoneyBill className="ml-2 text-yellow-400" />
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="bg-[#0d2235] text-white w-full outline-none"
              >
                <option value="asc">السعر (الأقل أولًا)</option>
                <option value="desc">السعر (الأعلى أولًا)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ قائمة العروض */}
      <div className="max-w-6xl mx-auto py-10 px-6 space-y-8">
        {filteredOffers.map((offer) => (
          <motion.div
            key={offer.id}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white shadow-lg rounded-lg overflow-hidden grid md:grid-cols-3"
          >
            {/* صورة العرض */}
            <div className="md:col-span-1">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* تفاصيل العرض */}
            <div className="md:col-span-2 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-red-600 mb-2">
                  {offer.title}
                </h2>
                <p className="text-gray-700 mb-3">
                  <strong>خطة البرنامج:</strong> {offer.plan}
                </p>
              </div>

              {/* السعر + زر الحجز */}
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-gray-800">
                  {offer.price} ريال للشخص
                </span>
                <a
                  href="#book"
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md shadow-md"
                >
                  احجز الآن
                </a>
              </div>
            </div>
          </motion.div>
        ))}

        {filteredOffers.length === 0 && (
          <p className="text-center text-gray-500">
            لا توجد عروض مطابقة للبحث.
          </p>
        )}
      </div>
    </section>
  );
}

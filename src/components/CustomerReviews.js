"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaStar } from "react-icons/fa";

export default function CustomerReviews() {
  const reviews = [
    {
      id: 1,
      name: "أحمد علي",
      text: "رحلة رائعة وخدمة ممتازة! كل شيء كان منظم بدقة وفريق العمل متعاون جدًا.",
      rating: 5,
      image: "/avatars/user1.png",
    },
    {
      id: 2,
      name: "سارة محمد",
      text: "تجربة سياحية لا تُنسى. الفندق والرحلات كانت فوق التوقعات. أنصح بالتعامل معهم.",
      rating: 4,
      image: "/avatars/user2.png",
    },
    {
      id: 3,
      name: "خالد العبدالله",
      text: "خدمة ممتازة وسرعة في الاستجابة. شكراً مسندة للسياحة على هذه التجربة الرائعة.",
      rating: 5,
      image: "/avatars/user3.png",
    },
    {
      id: 4,
      name: "ليلى حسين",
      text: "أجمل رحلة سياحية مع أفضل تنظيم. أشكركم من القلب.",
      rating: 5,
      image: "/avatars/user4.png",
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-white font-[Tajawal]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* العنوان */}
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center text-blue-800 mb-12"
        >
          آراء عملاؤنا
        </motion.h2>

        {/* السلايدر */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          breakpoints={{
            768: { slidesPerView: 2 }, // من التابلت يعرض رأيين
            1024: { slidesPerView: 3 }, // من اللابتوب يعرض 3
          }}
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={review.id}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-50 shadow-lg rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-xl transition h-full"
              >
                {/* صورة العميل */}
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-yellow-400"
                />

                {/* الاسم */}
                <h3 className="text-lg font-bold text-gray-800">
                  {review.name}
                </h3>

                {/* التقييم */}
                <div className="flex justify-center my-3 text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                {/* النص */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {review.text}
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

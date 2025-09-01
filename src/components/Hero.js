"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

export default function HeroAr() {
  const slides = [
    {
      id: 1,
      image: "/slides/malaysia.png",
      title: "رحلة في مولات كوالالمبور الساحرة",
      subtitle: "المسافرون العرب ماليزيا",
      button: "احجز رحلتك الآن",
    },
    {
      id: 2,
      image: "/slides/turkey.png",
      title: "جولة سياحية في تركيا التاريخية",
      subtitle: "المسافرون العرب تركيا",
      button: "احجز رحلتك الآن",
    },
    {
      id: 3,
      image: "/slides/dubai.png",
      title: "استمتع بسحر دبي السياحي",
      subtitle: "المسافرون العرب دبي",
      button: "احجز رحلتك الآن",
    },
  ];

  // Animations
  const textContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const textItem = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      className="relative w-full h-screen font-[Tajawal]"
      id="hero"
      dir="rtl"
    >
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade"
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-screen">
              {/* ✅ الصورة نفسها تغطي الشاشة */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* ✅ التدرج فوق الصورة */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

              {/* ✅ النصوص في الوسط */}
              <motion.div
                variants={textContainer}
                initial="hidden"
                animate="visible"
                className="absolute inset-0 flex flex-col justify-center items-center text-white px-6 text-center"
              >
                <motion.h1
                  variants={textItem}
                  className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4 bg-black/40 px-6 py-3 rounded-lg"
                >
                  {slide.title}
                </motion.h1>

                <motion.p
                  variants={textItem}
                  className="text-lg md:text-xl bg-black/30 px-4 py-2 rounded-md mb-4"
                >
                  {slide.subtitle}
                </motion.p>

                <motion.a
                  variants={textItem}
                  href="#book"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-2 inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md shadow-lg text-lg font-semibold transition-all duration-300"
                >
                  {slide.button}
                </motion.a>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ✅ أيقونات التواصل تحت بالنص */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 flex flex-row gap-4">
        {[
          {
            icon: <FaFacebookF size={20} />,
            color: "bg-blue-600 hover:bg-blue-700",
          },
          {
            icon: <FaTwitter size={20} />,
            color: "bg-sky-500 hover:bg-sky-600",
          },
          {
            icon: <FaWhatsapp size={20} />,
            color: "bg-green-500 hover:bg-green-600",
          },
          {
            icon: <FaInstagram size={20} />,
            color: "bg-pink-600 hover:bg-pink-700",
          },
          {
            icon: <FaYoutube size={20} />,
            color: "bg-red-600 hover:bg-red-700",
          },
        ].map((item, i) => (
          <motion.a
            key={i}
            href="#"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.2, rotate: 5 }}
            className={`${item.color} p-3 rounded-full text-white transition-all duration-300`}
          >
            {item.icon}
          </motion.a>
        ))}
      </div>

      {/* Scroll Arrow */}
      <motion.a
        href="#about"
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </motion.a>
    </section>
  );
}

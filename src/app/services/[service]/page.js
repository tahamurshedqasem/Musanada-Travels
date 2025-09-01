"use client";
import { useParams } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function ServiceDetail() {
  const { service } = useParams();

  // بيانات كل خدمة (مقالات + صور)
  const servicesDetails = {
    "hotel-booking": {
      title: "حجوزات الفنادق",
      images: [
        "/services/hotel1.jpg",
        "/services/hotel2.jpg",
        "/services/hotel3.jpg",
      ],
      content: `
        نقدم لك أفضل خدمات حجز الفنادق والمنتجعات حول العالم، 
        مع خيارات متنوعة تناسب جميع الأذواق والميزانيات.
        
        ✦ يمكنك الاختيار بين فنادق خمس نجوم فاخرة أو أماكن إقامة اقتصادية مريحة.  
        ✦ جميع الحجوزات تشمل خدمة عملاء 24/7.  
        ✦ خيارات إلغاء مجانية في كثير من الوجهات.  
      `,
    },
    "flight-tickets": {
      title: "تذاكر الطيران",
      images: ["/services/flight1.jpg", "/services/flight2.jpg"],
      content: `
        نوفر أفضل أسعار تذاكر الطيران مع شركات عالمية، 
        مع إمكانية اختيار مقاعدك وخدمات إضافية أثناء الرحلة.
        
        ✦ عروض موسمية مميزة.  
        ✦ خيارات للرحلات المباشرة أو الترانزيت.  
        ✦ دعم كامل أثناء الحجز وحتى الوصول.  
      `,
    },
    transportation: {
      title: "النقل والمواصلات",
      images: ["/services/transport1.jpg", "/services/transport2.jpg"],
      content: `
        خدمات نقل مريحة وآمنة تشمل استقبال من المطار وتوصيل إلى الفنادق أو الأماكن السياحية. 
        
        ✦ سيارات حديثة ومكيفة.  
        ✦ سائقون محترفون يتحدثون عدة لغات.  
        ✦ رحلات خاصة أو جماعية حسب اختيارك.  
      `,
    },
    tours: {
      title: "الرحلات السياحية",
      images: [
        "/services/tour1.jpg",
        "/services/tour2.jpg",
        "/services/tour3.jpg",
      ],
      content: `
        تنظيم جولات سياحية مميزة لزيارة أهم المعالم التاريخية والطبيعية والثقافية. 
        
        ✦ مرشدون سياحيون خبراء.  
        ✦ برامج يومية مرنة تناسب وقتك.  
        ✦ إمكانية تخصيص رحلتك بالكامل.  
      `,
    },
    visa: {
      title: "الفيزا والسفر",
      images: ["/services/visa1.jpg"],
      content: `
        نوفر خدمات استخراج التأشيرات السياحية بسهولة وسرعة، 
        مع متابعة كاملة لإجراءات الطلب حتى استلام الفيزا. 
        
        ✦ دعم في تجهيز المستندات.  
        ✦ متابعة الطلب خطوة بخطوة.  
        ✦ استشارات مجانية قبل التقديم.  
      `,
    },
  };

  const serviceData = servicesDetails[service];

  if (!serviceData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">
        🚫 الخدمة غير موجودة
      </div>
    );
  }

  return (
    <article
      className="min-h-screen bg-gray-50 py-16 px-6 font-[Tajawal]"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        {/* ✅ سلايدر الصور */}
        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ clickable: true }}
          navigation
          className="w-full h-96"
        >
          {serviceData.images.map((img, idx) => (
            <SwiperSlide key={idx}>
              <img
                src={img}
                alt={serviceData.title}
                className="w-full h-96 object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ✅ المقال */}
        <div className="p-8">
          <h1 className="text-3xl font-bold text-yellow-600 mb-6">
            {serviceData.title}
          </h1>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {serviceData.content}
          </p>

          {/* ✅ زر الحجز */}
          <div className="mt-10 text-center">
            <a
              href="#book"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md text-lg font-semibold shadow-md transition"
            >
              احجز الآن
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

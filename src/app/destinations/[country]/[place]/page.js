"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// بيانات المعالم
const articles = {
  petronas: {
    title: "برج بتروناس - كوالالمبور",
    images: [
      "/places/petronas1.png",
      "/places/petronas2.png",
      "/places/petronas3.png",
    ],
    content: `
      برج بتروناس هو أحد أطول الأبراج التوأم في العالم، ويُعتبر رمزاً للعاصمة الماليزية كوالالمبور.
      يوفر إطلالة مذهلة على المدينة من الجسر السماوي الذي يربط بين البرجين.
    `,
  },
  batu: {
    title: "كهوف باتو",
    images: ["/places/batu1.png", "/places/batu2.png"],
    content: `
      تقع كهوف باتو على بُعد 13 كم من كوالالمبور، وهي من أهم المواقع السياحية والدينية.
      تتميز بتمثال ضخم للآلهة الهندوسية وسلالم ملونة تؤدي إلى الكهف الرئيسي.
    `,
  },
  langkawi: {
    title: "جزيرة لانكاوي",
    images: [
      "/places/langkawi1.png",
      "/places/langkawi2.png",
      "/places/langkawi3.png",
    ],
    content: `
      لانكاوي جزيرة استوائية رائعة تتميز بشواطئها الرملية البيضاء والطبيعة الخلابة.
      من أبرز الأنشطة فيها ركوب التلفريك وزيارة جسر لانكاوي السماوي.
    `,
  },
};

export default function PlacePage() {
  const { place } = useParams();
  const placeData = articles[place];

  // حالة التقييم والتعليقات
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  if (!placeData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        🚫 المعلم غير موجود
      </div>
    );
  }

  // حفظ تعليق
  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      setComments([...comments, { text: comment, stars: rating }]);
      setComment("");
      setRating(0);
    }
  };

  return (
    <article
      className="min-h-screen bg-gray-50 py-16 px-6 font-[Tajawal]"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden mt-10">
        {/* ✅ سلايدر الصور */}
        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ clickable: true }}
          navigation
          className="w-full h-96"
        >
          {placeData.images.map((img, idx) => (
            <SwiperSlide key={idx}>
              <img
                src={img}
                alt={placeData.title}
                className="w-full h-96 object-cover "
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="p-8">
          {/* عنوان ومحتوى */}
          <h1 className="text-3xl font-bold text-yellow-600 mb-6">
            {placeData.title}
          </h1>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {placeData.content}
          </p>

          {/* زر الحجز */}
          <div className="mt-8">
            <a
              href="#book"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md text-lg shadow-md"
            >
              احجز رحلتك الآن
            </a>
          </div>

          {/* ✅ التقييم بالنجوم */}
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-4">شارك تقييمك</h2>
            <div className="flex gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  className={`cursor-pointer text-3xl ${
                    star <= rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>

            {/* ✅ إدخال التعليقات */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="اكتب تعليقك هنا..."
                className="w-full border rounded-md p-3"
                rows="3"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md self-start"
              >
                إرسال التعليق
              </button>
            </form>

            {/* ✅ عرض التعليقات */}
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-3">التعليقات:</h3>
              {comments.length === 0 && (
                <p className="text-gray-500">لا توجد تعليقات بعد.</p>
              )}
              {comments.map((c, i) => (
                <div
                  key={i}
                  className="bg-gray-100 rounded-md p-3 mb-3 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <div className="text-yellow-400">
                      {"★".repeat(c.stars)}
                      {"☆".repeat(5 - c.stars)}
                    </div>
                  </div>
                  <p className="mt-2 text-gray-700">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

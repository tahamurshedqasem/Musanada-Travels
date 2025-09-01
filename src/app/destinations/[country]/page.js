"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CountryPage() {
  const { country } = useParams();

  // بيانات الوجهات
  const data = {
    malaysia: {
      name: "ماليزيا",
      places: [
        {
          slug: "petronas",
          name: "برج بتروناس",
          description: "أطول برجين توأم في العالم ورمز ماليزيا الشهير.",
          image: "/places/petronas.png",
        },
        {
          slug: "batu",
          name: "كهوف باتو",
          description: "كهف طبيعي ومعلم ديني شهير بالقرب من كوالالمبور.",
          image: "/places/batu.png",
        },
        {
          slug: "langkawi",
          name: "جزيرة لانكاوي",
          description: "جزيرة استوائية خلابة تضم شواطئ ومناظر طبيعية ساحرة.",
          image: "/places/langkawi.png",
        },
      ],
    },
    turkey: {
      name: "تركيا",
      places: [
        {
          slug: "ayasofia",
          name: "آيا صوفيا",
          description:
            "متحف تاريخي عريق في اسطنبول يجمع بين الفن المسيحي والإسلامي.",
          image: "/places/ayasofia.png",
        },
        {
          slug: "cappadocia",
          name: "كبادوكيا",
          description:
            "أشهر منطقة لمناطيد الهواء الساخن مع مناظر طبيعية ساحرة.",
          image: "/places/cappadocia.png",
        },
        {
          slug: "antalya",
          name: "أنطاليا",
          description:
            "مدينة ساحلية تتميز بشواطئها الزرقاء الفيروزية ومنتجعاتها.",
          image: "/places/antalya.png",
        },
      ],
    },
  };

  const countryData = data[country];

  if (!countryData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        🚫 الوجهة غير موجودة
      </div>
    );
  }

  return (
    <section
      className="min-h-screen bg-gray-100 py-16 px-6 font-[Tajawal]"
      dir="rtl"
    >
      <h1 className="text-4xl font-bold text-center text-yellow-500 mb-12">
        {countryData.name} - معالم سياحية
      </h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {countryData.places.map((place, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2">{place.name}</h2>
              <p className="text-gray-600 mb-4">{place.description}</p>

              <div className="flex justify-between items-center">
                <Link
                  href={`/destinations/${country}/${place.slug}`}
                  className="text-blue-600 hover:underline"
                >
                  اقرأ المزيد
                </Link>
                <a
                  href="#book"
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
                >
                  احجز الآن
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

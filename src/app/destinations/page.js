"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DestinationsPage() {
  const destinations = [
    {
      id: 1,
      slug: "malaysia",
      name: "ماليزيا",
      description:
        "استمتع بالطبيعة الخلابة في ماليزيا وزيارة كوالالمبور ولانكاوي.",
      image: "/slides/malaysia.png",
    },
    {
      id: 2,
      slug: "turkey",
      name: "تركيا",
      description: "رحلة تاريخية في اسطنبول، كبادوكيا، وأنطاليا.",
      image: "/slides/turkey.png",
    },
    {
      id: 3,
      slug: "dubai",
      name: "دبي",
      description: "استمتع بسحر دبي، برج خليفة، وجزيرة النخلة.",
      image: "/slides/dubai.png",
    },
  ];

  return (
    <section
      className="min-h-screen bg-gray-100 py-16 px-6 font-[Tajawal]"
      dir="rtl"
    >
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl font-bold text-center text-yellow-500 mb-12"
      >
        الوجهات السياحية
      </motion.h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {destinations.map((dest, index) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                {dest.name}
              </h2>
              <p className="text-gray-600 mb-4">{dest.description}</p>

              {/* 🔗 رابط لصفحة الدولة */}
              <Link
                href={`/destinations/${dest.slug}`}
                className="inline-block bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md shadow-md transition"
              >
                استكشف {dest.name}
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

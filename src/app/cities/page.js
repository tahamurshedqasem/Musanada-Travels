"use client";
import Link from "next/link";
import { useState } from "react";

export default function CitiesPage() {
  const cities = [
    {
      id: 1,
      name: "كوالالمبور",
      country: "ماليزيا",
      description: "مدينة عصرية مع أبراج بتروناس الشهيرة وأسواق متنوعة.",
      image: "/cities/kl.png",
      best: true,
    },
    {
      id: 2,
      name: "اسطنبول",
      country: "تركيا",
      description:
        "مدينة تاريخية تجمع بين الشرق والغرب، مع معالم مثل آيا صوفيا.",
      image: "/cities/istanbul.png",
      best: true,
    },
    {
      id: 3,
      name: "دبي",
      country: "الإمارات",
      description: "مدينة المستقبل ببرج خليفة وأكبر مراكز التسوق.",
      image: "/cities/dubai.png",
      best: true,
    },
  ];

  const [selectedCountry, setSelectedCountry] = useState("الكل");
  const [filterBest, setFilterBest] = useState(false);

  const countries = ["الكل", "ماليزيا", "تركيا", "الإمارات"];

  const filteredCities = cities.filter((city) => {
    const matchCountry =
      selectedCountry === "الكل" || city.country === selectedCountry;
    const matchBest = !filterBest || city.best;
    return matchCountry && matchBest;
  });

  return (
    <section
      className="min-h-screen bg-gray-50 py-16 px-6 font-[Tajawal]"
      dir="rtl"
    >
      <h1 className="text-4xl font-bold text-center text-yellow-500 mb-12">
        المدن السياحية
      </h1>

      {/* أدوات التصفية */}
      <div className="flex flex-col md:flex-row justify-center gap-6 mb-10">
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="px-4 py-2 border rounded-md shadow-sm focus:ring focus:ring-yellow-400"
        >
          {countries.map((country, i) => (
            <option key={i} value={country}>
              {country}
            </option>
          ))}
        </select>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filterBest}
            onChange={() => setFilterBest(!filterBest)}
            className="w-4 h-4"
          />
          <span>عرض الأفضل فقط</span>
        </label>
      </div>

      {/* المدن */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCities.map((city) => (
          <Link key={city.id} href={`/cities/${city.id}`}>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer">
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h2 className="text-2xl font-bold text-emerald-700">
                  {city.name}
                </h2>
                <p className="text-gray-500 mb-3">{city.country}</p>
                <p className="text-gray-700 mb-4">{city.description}</p>
                <span className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-lg">
                  تفاصيل المدينة
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredCities.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          لا توجد مدن مطابقة للفلترة الحالية.
        </p>
      )}
    </section>
  );
}

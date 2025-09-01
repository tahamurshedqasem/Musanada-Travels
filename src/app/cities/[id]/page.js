"use client";
import { useParams } from "next/navigation";

const cities = [
  {
    id: 1,
    name: "كوالالمبور",
    country: "ماليزيا",
    description: [
      "كوالالمبور هي العاصمة الفيدرالية لماليزيا وأكبر مدنها من حيث عدد السكان. تقع في قلب شبه الجزيرة الماليزية، وتُعتبر مركزًا اقتصاديًا وثقافيًا وسياسيًا هامًا في جنوب شرق آسيا.",
      "المدينة تشتهر بأبراج بتروناس التوأم، والتي كانت أطول مبنى في العالم لسنوات طويلة، وهي رمز بارز للنهضة الاقتصادية الماليزية. بالإضافة إلى ذلك، تضم كوالالمبور العديد من مراكز التسوق العالمية مثل بافيليون وSuria KLCC التي توفر تجربة تسوق فاخرة.",
      "لا تقتصر المدينة على ناطحات السحاب فقط، بل تحتوي أيضًا على معالم طبيعية وسياحية مثل كهوف باتو الشهيرة، والتي تجذب آلاف الزوار سنويًا لتميزها بجمالها الطبيعي وارتباطها بالثقافة الهندوسية.",
      "كوالالمبور تُعد وجهة مثالية لمحبي المأكولات حيث تتنوع المطاعم من الأكلات الماليزية التقليدية إلى المطابخ العالمية. كما يمكن للسياح الاستمتاع بزيارة الأسواق الشعبية مثل شارع العرب (Bukit Bintang) حيث تُمزج الأجواء الشرقية بالحداثة.",
    ],
    images: ["/cities/kl1.png", "/cities/kl2.png", "/cities/kl3.png"],
    places: [
      "أبراج بتروناس",
      "مركز بافيليون للتسوق",
      "كهوف باتو",
      "الحدائق النباتية",
      "الشارع العربي",
    ],
  },
  {
    id: 2,
    name: "اسطنبول",
    country: "تركيا",
    description: [
      "اسطنبول، عاصمة الإمبراطوريات البيزنطية والعثمانية، تُعد من أعظم المدن التاريخية في العالم. تقع على مضيق البوسفور وتجمع بين قارتي آسيا وأوروبا.",
      "تتميز اسطنبول بمعالمها الشهيرة مثل آيا صوفيا التي تحولت من كنيسة إلى مسجد ثم إلى متحف، وجامع السلطان أحمد المعروف بالمسجد الأزرق. كما يعتبر البازار الكبير واحدًا من أقدم وأكبر الأسواق المغطاة في العالم.",
      "المدينة تقدم تجربة غنية تجمع بين التاريخ، الفن، المأكولات التركية الشهية مثل الكباب والبقلاوة، بالإضافة إلى الحياة الليلية العصرية.",
    ],
    images: ["/cities/istanbul1.png", "/cities/istanbul2.png"],
    places: ["آيا صوفيا", "جامع السلطان أحمد", "البازار الكبير", "قصر توبكابي"],
  },
  {
    id: 3,
    name: "دبي",
    country: "الإمارات",
    description: [
      "دبي هي جوهرة الإمارات العربية المتحدة وأشهر مدنها عالميًا. تشتهر بالتطور العمراني السريع وناطحات السحاب مثل برج خليفة، أطول برج في العالم.",
      "المدينة توفر تجربة تسوق فاخرة في دبي مول، إضافةً إلى مغامرات صحراوية مميزة مثل رحلات السفاري وركوب الجمال. كما تُعد جزر النخلة واحدة من أعظم الإنجازات الهندسية في العالم.",
      "بالإضافة إلى ذلك، تحتضن دبي مجموعة من الفعاليات العالمية مثل إكسبو، ومهرجانات التسوق التي تجعلها وجهة سياحية وتجارية في آن واحد.",
    ],
    images: ["/cities/dubai1.png", "/cities/dubai2.png"],
    places: [
      "برج خليفة",
      "دبي مول",
      "جزيرة النخلة",
      "سوق الذهب",
      "المدينة القديمة",
    ],
  },
];

export default function CityDetails() {
  const { id } = useParams();
  const city = cities.find((c) => c.id.toString() === id);

  if (!city) {
    return (
      <p className="text-center text-red-600 mt-20">
        لم يتم العثور على المدينة
      </p>
    );
  }

  return (
    <section
      className="min-h-screen bg-gray-50 py-16 px-6 font-[Tajawal]"
      dir="rtl"
    >
      <h1 className="text-4xl font-bold text-center text-yellow-500 mb-8">
        {city.name} - {city.country}
      </h1>

      {/* صور المدينة */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {city.images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={city.name}
            className="w-full h-64 object-cover rounded-lg shadow"
          />
        ))}
      </div>

      {/* مقال طويل */}
      <div className="max-w-4xl mx-auto mb-12">
        {city.description.map((para, i) => (
          <p key={i} className="text-lg text-gray-700 mb-6 leading-relaxed">
            {para}
          </p>
        ))}
      </div>

      {/* أماكن سياحية */}
      <h2 className="text-2xl font-bold text-emerald-700 mb-4 text-center">
        أفضل الأماكن السياحية في {city.name}
      </h2>
      <ul className="list-disc list-inside text-gray-700 max-w-2xl mx-auto mb-10">
        {city.places.map((place, i) => (
          <li key={i} className="mb-2">
            {place}
          </li>
        ))}
      </ul>

      {/* زر الحجز */}
      <div className="text-center">
        <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg shadow-lg text-lg font-semibold">
          احجز الآن
        </button>
      </div>
    </section>
  );
}

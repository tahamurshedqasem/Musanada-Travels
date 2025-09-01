"use client";
import { motion } from "framer-motion";

export default function AboutCompany() {
  return (
    <section id="about" className="py-20 bg-gray-50 font-[Tajawal]" dir="rtl">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* العنوان */}
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center text-emerald-800 mb-12"
        >
          عن الشركة
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* النص */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-gray-700 space-y-6"
          >
            <p>
              تأسست{" "}
              <span className="font-bold text-emerald-700">مساندة للسفر</span>{" "}
              لتكون بوابتك نحو عالم من المغامرات السياحية والخدمات المتميزة. نحن
              نسعى جاهدين لتقديم أفضل التجارب التي تلبي تطلعات المسافر العربي،
              مع الحفاظ على أعلى معايير الجودة والراحة.
            </p>

            {/* الرؤية */}
            <div>
              <h3 className="text-xl font-bold text-yellow-600 mb-2">رؤيتنا</h3>
              <p>
                أن نصبح الوجهة الأولى لكل من يبحث عن رحلات تجمع بين المتعة
                والمعرفة والثقافة، مع لمسة من الابتكار والتميز.
              </p>
            </div>

            {/* الرسالة */}
            <div>
              <h3 className="text-xl font-bold text-yellow-600 mb-2">
                رسالتنا
              </h3>
              <p>
                تقديم خدمات متكاملة وبرامج سياحية متنوعة تراعي احتياجات
                المسافرين، وتساهم في صناعة لحظات لا تُنسى وذكريات تدوم مدى
                الحياة.
              </p>
            </div>

            {/* القيم */}
            <div>
              <h3 className="text-xl font-bold text-yellow-600 mb-2">قيمنا</h3>
              <ul className="list-disc pr-6 space-y-2 marker:text-emerald-600">
                <li>الجودة والالتزام في كل تفاصيل الرحلة.</li>
                <li>الشفافية والمصداقية مع العملاء والشركاء.</li>
                <li>الابتكار المستمر في العروض والخدمات.</li>
                <li>العناية براحة ورضا المسافر.</li>
              </ul>
            </div>
          </motion.div>

          {/* صورة */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src="/about-company.png" // ضع صورة مناسبة هنا (سياحة/رحلات/فريق عمل)
              alt="عن الشركة"
              className="rounded-2xl shadow-xl w-full md:w-[90%] object-cover border-4 border-emerald-600"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

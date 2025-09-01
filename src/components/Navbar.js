"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { title: "الوجهات السياحية", href: "/destinations" },
    { title: "المدن السياحية", href: "/cities" },
    { title: "العروض السياحية", href: "/offers" },
    { title: "خدماتنا", href: "/services" },
    { title: "عن الشركة", href: "/#about" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-black via-gray-900 to-emerald-900 shadow-md"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-16 text-white">
        {/* الشعار */}
        <Link href="/" className="text-2xl font-extrabold tracking-wide">
          <span className="text-yellow-400">مساندة</span> للسفر
        </Link>

        {/* روابط الديسكتوب */}
        <div className="hidden md:flex items-center gap-12 font-medium">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="relative group transition-colors duration-300"
            >
              {item.title}
              <span className="absolute right-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* زر الموبايل */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* قائمة الموبايل */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-900 text-white px-6 py-6 space-y-4"
          >
            {menuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-lg hover:text-yellow-400 transition"
              >
                {item.title}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

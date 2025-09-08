import React from "react";
import { ReactTyped } from "react-typed";
import Image from "next/image";
import { motion, useAnimation } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center text-white px-6 md:px-20 overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-gray-900 via-gray-950 to-gray-900"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Left Content */}
      <motion.div
        className="flex-1 text-left space-y-6 z-10"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold tracking-tight"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          Nur Rukhan <span className="text-blue-400">Saputra</span>
        </motion.h1>

        <motion.div
          className="text-xl md:text-2xl max-w-2xl leading-relaxed text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <ReactTyped
            strings={[
              "Seorang Content Creator yang selalu menghadirkan karya kreatif dan inspiratif untuk audiens.",
              "Software Engineer dengan fokus pada solusi teknologi yang efisien, modern, dan scalable.",
              "Spesialis Web Developer yang berpengalaman dalam membangun website elegan, dinamis, dan profesional.",
            ]}
            typeSpeed={50}
            backSpeed={30}
            loop
          />
        </motion.div>

        <motion.a
          href="#projects"
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Lihat Karya Saya
        </motion.a>
      </motion.div>

      {/* Right Image */}
      <motion.div
        className="flex-1 flex justify-center mt-10 md:mt-0 z-10"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <Image
          src="/img/WhatsApp Image 2024-11-20 at 06.58.30_5a99d148.jpg"
          alt="Nur Rukhan Saputra"
          width={400}
          height={400}
          className="rounded-full shadow-lg object-cover"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;

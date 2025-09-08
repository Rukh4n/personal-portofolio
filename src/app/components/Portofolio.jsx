"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, Utensils, Car, ExternalLink } from "lucide-react";

const portfolios = [
  {
    src: "/img/cafee-shop.png",
    alt: "Cafe Shop Website",
    title: "Website Cafe Shop",
    description:
      "Sebuah website elegan untuk cafe modern, lengkap dengan menu digital, informasi lokasi, dan sistem reservasi sederhana. Dirancang untuk memberikan pengalaman browsing yang hangat dan profesional, seolah-olah pengunjung sudah mencicipi kopi sebelum datang langsung ☕.",
    bg: "from-gray-900 via-gray-950 to-gray-900",
    icon: Coffee,
    link: "https://template-cafee.vercel.app/",
  },
  {
    src: "/img/restoran.png",
    alt: "Restaurant Website",
    title: "Website Restoran",
    description:
      "Website restoran dengan desain clean dan interaktif, menampilkan menu, galeri makanan, hingga testimoni pelanggan. Fokus utama ada pada tampilan visual yang menggugah selera sekaligus memudahkan pelanggan untuk melakukan reservasi meja. 🍽️",
    bg: "from-gray-800 via-gray-900 to-gray-950",
    icon: Utensils,
    link: "https://restoran-weld.vercel.app/",
  },
  {
    src: "/img/cars-reservasion.png",
    alt: "Car Reservation System",
    title: "Sistem Reservasi Mobil",
    description:
      "Sebuah aplikasi berbasis web untuk pemesanan mobil yang praktis dan efisien. Pengguna bisa memilih mobil, menentukan tanggal, dan langsung melakukan reservasi online. Solusi ini dirancang untuk memudahkan bisnis rental dalam mengelola armadanya 🚗.",
    bg: "from-gray-700 via-gray-850 to-gray-950",
    icon: Car,
    link: "https://car-rental-ruddy-tau.vercel.app/",
  },
];

const Portofolio = () => {
  return (
    <section id="portfolio" className="bg-gray-950 text-white px-6 md:px-20 py-20">
      <motion.h2
        className="text-4xl font-bold mb-6 text-center text-blue-400"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Portofolio
      </motion.h2>

      <motion.p
        className="text-lg max-w-3xl text-center text-gray-300 mb-12 leading-relaxed mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Ini adalah beberapa hasil karya yang pernah saya buat. Mulai dari
        website company profile, sistem berbasis web, hingga aplikasi interaktif
        yang dirancang dengan tampilan profesional dan performa yang optimal. 🚀  
        Saya percaya setiap project adalah kesempatan untuk belajar dan
        menciptakan solusi yang bermanfaat.
      </motion.p>

      <div className="flex flex-col gap-24">
        {portfolios.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              className={`min-h-screen grid md:grid-cols-2 gap-10 items-center rounded-2xl p-10 bg-gradient-to-r ${item.bg}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.3 }}
              viewport={{ once: true }}
            >
              {/* Gambar */}
              <motion.div
                className="flex justify-center"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-lg object-cover"
                />
              </motion.div>

              {/* Keterangan */}
              <motion.div
                className="flex flex-col justify-center space-y-4"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-8 h-8 text-blue-400" />
                  <h3 className="text-2xl font-semibold text-blue-400">{item.title}</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {item.description}
                </p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition font-medium"
                >
                  Lihat Website <ExternalLink className="w-5 h-5" />
                </a>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Portofolio;

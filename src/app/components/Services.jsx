import React from "react";
import { Briefcase, Heart, Wrench, Building2 } from "lucide-react";

const services = [
  {
    title: "Website Profile Perusahaan",
    description:
      "Membangun website company profile yang elegan, modern, dan profesional untuk meningkatkan citra bisnis Anda.",
    icon: <Building2 className="w-10 h-10 text-blue-400" />,
  },
  {
    title: "Website Undangan Pernikahan",
    description:
      "Membuat undangan pernikahan digital yang cantik, interaktif, dan mudah diakses oleh semua tamu undangan.",
    icon: <Heart className="w-10 h-10 text-pink-400" />,
  },
  {
    title: "Perbaikan Website",
    description:
      "Menyediakan layanan perbaikan dan optimasi website agar tampil lebih cepat, responsif, dan aman digunakan.",
    icon: <Wrench className="w-10 h-10 text-yellow-400" />,
  },
  {
    title: "Sistem Perusahaan",
    description:
      "Mengembangkan sistem custom untuk perusahaan Anda, mulai dari manajemen data hingga aplikasi berbasis web.",
    icon: <Briefcase className="w-10 h-10 text-green-400" />,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="min-h-screen bg-gray-950 text-white px-6 md:px-20 py-20 flex flex-col items-center"
    >
      <h2 className="text-4xl font-bold mb-6 text-blue-400">My Services</h2>
      <p className="text-lg max-w-3xl text-center text-gray-300 mb-16 leading-relaxed">
        Saya menyediakan berbagai layanan pengembangan web, mulai dari website
        personal hingga sistem perusahaan. Semua dikerjakan dengan fokus pada
        kualitas, performa, dan desain yang profesional 🚀.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-xl p-8 shadow-md hover:shadow-lg transition flex flex-col items-start gap-4"
          >
            {service.icon}
            <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

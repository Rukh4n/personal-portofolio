import React from "react";
import { User, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Andi Pratama",
    role: "Owner Cafe Modern",
    feedback:
      "Website Cafe Shop yang dibuat sangat membantu meningkatkan branding usaha saya. Tampilan elegan dan fitur reservasinya bikin pelanggan betah. Rasanya seperti punya barista digital sendiri!",
  },
  {
    name: "Siti Rahmawati",
    role: "Manajer Restoran",
    feedback:
      "Website restoran yang dibuat tampil profesional dan menggugah selera. Reservasi meja jadi lebih mudah, pelanggan pun semakin nyaman. Tim benar-benar memahami kebutuhan bisnis saya.",
  },
  {
    name: "Budi Santoso",
    role: "Pemilik Rental Mobil",
    feedback:
      "Sistem reservasi mobil yang dirancang sangat praktis. Manajemen armada jadi lebih teratur, dan pelanggan saya bisa pesan mobil kapan saja tanpa ribet. Solusi yang benar-benar bermanfaat!",
  },
];

const Testimonial = () => {
  return (
    <section
      id="testimonial"
      className="min-h-screen bg-gray-950 text-white px-6 md:px-20 py-20 flex flex-col items-center"
    >
      {/* Judul Section */}
      <motion.h2
        className="text-4xl font-bold mb-6 text-blue-400"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Testimonial
      </motion.h2>

      <motion.p
        className="text-lg max-w-3xl text-center text-gray-300 mb-12 leading-relaxed"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        Beberapa klien yang pernah bekerja sama dengan saya membagikan pengalaman mereka. 
        Inilah bukti nyata bagaimana setiap project mampu memberi dampak positif dan solusi bagi bisnis mereka.
      </motion.p>

      {/* Card Testimonials */}
      <div className="grid md:grid-cols-3 gap-10">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            className="bg-gray-900 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center space-y-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Profile + Nama */}
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-4 rounded-full">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <span className="text-sm text-gray-400">{item.role}</span>
              </div>
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>

            {/* Quote + Feedback */}
            <Quote className="w-6 h-6 text-blue-400 mt-2" />
            <p className="text-gray-300 leading-relaxed">{item.feedback}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;

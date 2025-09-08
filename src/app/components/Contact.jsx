"use client";
import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Instagram, MessageCircle } from "lucide-react";

const contacts = [
  {
    name: "WhatsApp",
    value: "6285727165906",
    icon: <Phone className="w-6 h-6 text-green-400" />,
    link: "https://wa.me/6285727165906",
  },
  {
    name: "TikTok",
    value: "nur_rukhan",
    icon: <MessageCircle className="w-6 h-6 text-pink-400" />,
    link: "https://www.tiktok.com/@nur_rukhan",
  },
  {
    name: "Instagram",
    value: "nur_rukhan",
    icon: <Instagram className="w-6 h-6 text-purple-400" />,
    link: "https://www.instagram.com/nur_rukhan",
  },
  {
    name: "Gmail",
    value: "nurrukhans@gmail.com",
    icon: <Mail className="w-6 h-6 text-red-400" />,
    link: "mailto:nurrukhans@gmail.com",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gray-950 text-white px-6 md:px-20 py-20 flex flex-col items-center"
    >
      <motion.h2
        className="text-4xl font-bold mb-6 text-blue-400"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h2>

      <motion.p
        className="text-lg max-w-2xl text-center text-gray-300 mb-12 leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Punya ide, project, atau sekadar ingin ngobrol seputar teknologi? 🚀  
        Jangan ragu untuk menghubungi saya melalui kontak di bawah ini.  
        Saya selalu senang bertukar pikiran dan mungkin saja kita bisa berkolaborasi!
      </motion.p>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-3xl">
        {contacts.map((item, index) => (
          <motion.a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-gray-900 px-6 py-4 rounded-xl shadow-md hover:shadow-lg hover:bg-gray-800 transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="p-3 bg-gray-800 rounded-full">{item.icon}</div>
            <div>
              <h3 className="text-lg font-semibold text-white">{item.name}</h3>
              <p className="text-gray-400">{item.value}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Contact;

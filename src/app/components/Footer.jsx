import React from "react";

const Footer = () => {
  return (
    <footer className="min-h-screen bg-gray-950 text-gray-300 flex flex-col justify-between px-6 md:px-20 py-16">
      {/* Bagian Atas */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 w-full">
        {/* Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-blue-400 mb-4">
            Nur Rukhan 🚀
          </h2>
          <p className="max-w-sm text-gray-400 leading-relaxed">
            Portofolio ini adalah cerminan perjalanan saya dalam dunia
            teknologi. Setiap karya yang ditampilkan lahir dari semangat belajar,
            dedikasi, dan keinginan untuk memberikan solusi yang bermanfaat.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-400">
            <li>
              <a href="#about" className="hover:text-blue-400 transition">
                Tentang Saya
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-blue-400 transition">
                Portofolio
              </a>
            </li>
            <li>
              <a href="#testimonial" className="hover:text-blue-400 transition">
                Testimonial
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-blue-400 transition">
                Kontak
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold text-white mb-4">Ikuti Saya</h3>
          <ul className="space-y-3 text-gray-400">
            <li>
              <a
                href="https://wa.me/6285727165906"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-400 transition"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com/@nur_rukhan"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition"
              >
                TikTok
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/nur_rukhan"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="mailto:nurrukhans@gmail.com"
                className="hover:text-red-400 transition"
              >
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bagian Tengah */}
      <div className="mt-16 text-center">
        <h3 className="text-2xl font-semibold text-blue-400 mb-4">
          Mari Berkolaborasi ✨
        </h3>
        <p className="max-w-2xl mx-auto text-gray-400 leading-relaxed">
          Jika Anda memiliki ide, project, atau sekadar ingin berdiskusi, saya
          sangat terbuka untuk berkolaborasi. Dunia digital adalah ruang besar
          yang penuh peluang, mari kita wujudkan sesuatu yang luar biasa
          bersama-sama!
        </p>
      </div>

      {/* Bagian Bawah */}
      <div className="mt-20 border-t border-gray-700 pt-6 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Nur Rukhan. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

"use client";
import React from "react";
import Image from "next/image";
import {
  Code,
  Database,
  Network,
  Server,
  Globe,
  Boxes,
} from "lucide-react";

const skills = [
  { name: "Web Development", icon: <Globe className="w-6 h-6 text-blue-400" /> },
  { name: "API Integration", icon: <Network className="w-6 h-6 text-green-400" /> },
  { name: "Realtime Application", icon: <Server className="w-6 h-6 text-yellow-400" /> },
  { name: "PHP", icon: <Code className="w-6 h-6 text-purple-400" /> },
  { name: "Laravel", icon: <Boxes className="w-6 h-6 text-red-500" /> },
  { name: "Next.js", icon: <Code className="w-6 h-6 text-white" /> },
  { name: "Node.js", icon: <Code className="w-6 h-6 text-green-500" /> },
  { name: "MySQL", icon: <Database className="w-6 h-6 text-blue-500" /> },
  { name: "PostgreSQL", icon: <Database className="w-6 h-6 text-indigo-500" /> },
];

const logos = [
  { src: "/img/regis_logo.png", alt: "Regis Logo" },
  { src: "/img/git_logo.png", alt: "Git Logo" },
  { src: "/img/laravel_logo.svg", alt: "Laravel Logo" },
  { src: "/img/mysql_logo.svg", alt: "MySQL Logo" },
  { src: "/img/nextjs_logo.png", alt: "Next.js Logo" },
  { src: "/img/posgreesql_logo.svg.png", alt: "PostgreSQL Logo" },
  { src: "/img/reactjs_logopng.png", alt: "React.js Logo" },
];

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white px-6 md:px-20 py-20"
    >
      <h2 className="text-4xl font-bold mb-12 text-blue-400">About Me</h2>

      {/* Two Columns: Description Left, Skills Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl mb-16">
        {/* Description */}
        <div className="flex items-center">
          <p className="text-lg text-gray-300 leading-relaxed">
            Hai, saya{" "}
            <span className="text-blue-400 font-semibold">
              Nur Rukhan Saputra
            </span>{" "}
            👋. Saya adalah seorang web developer yang suka mengubah ide jadi sesuatu
            yang nyata di dunia digital. Mulai dari bikin website yang elegan,
            integrasi API yang rapi, sampai aplikasi real-time yang interaktif — itu
            semua bagian dari passion saya. Dengan pengalaman di{" "}
            <span className="text-blue-300">PHP, Laravel, Next.js, Node.js, MySQL,</span>{" "}
            dan <span className="text-blue-300">PostgreSQL</span>, saya selalu
            berusaha memberikan solusi yang tidak hanya bekerja dengan baik, tapi
            juga scalable dan profesional. 🚀
          </p>
        </div>

        {/* Skills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-gray-900 px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition"
            >
              {skill.icon}
              <span className="text-lg">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Logos */}
      <div className="flex flex-wrap justify-center gap-8">
        {logos.map((logo, index) => (
          <div key={index} className="w-20 h-20">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={80}
              height={80}
              className="rounded-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;

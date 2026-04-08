import Carousel from "./Carousel";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    desc: "Platform jual beli modern dengan fitur lengkap",
    tech: ["React", "Node", "Stripe"],
  },
  {
    title: "Learning Management System",
    desc: "Platform belajar online dengan video & quiz",
    tech: ["Next.js", "MongoDB"],
  },
  {
    title: "Dashboard Analytics",
    desc: "Visualisasi data real-time",
    tech: ["React", "Firebase"],
  },
  {
    title: "AI Content Generator",
    desc: "Generate konten otomatis pakai AI",
    tech: ["OpenAI", "Python"],
  },
  {
    title: "Portfolio Website",
    desc: "Website personal modern & interaktif",
    tech: ["React", "Tailwind"],
  },
  {
    title: "Video Editing Content",
    desc: "Konten kreatif & storytelling visual",
    tech: ["Premiere Pro"],
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-emerald-100 to-teal-200 
      dark:from-emerald-950 dark:to-teal-900"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-center mb-12 text-green-900 dark:text-green-200"
        >
          Projects & Karya 🚀
        </motion.h2>

      {/* CAROUSEL DIHAPUS */}

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6">

          {projects.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ delay: i * 0.1 }}
              className="
                p-6 rounded-2xl 
                bg-white/70 dark:bg-zinc-900/70 backdrop-blur
                border border-green-200
                shadow-md hover:shadow-2xl
                transition-all duration-300
              "
            >
              {/* TITLE */}
              <h3 className="font-bold text-lg text-green-900 dark:text-green-200 mb-2">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="text-sm text-green-800 mb-4">
                {item.desc}
              </p>

              {/* TECH */}
              <div className="flex flex-wrap gap-2 mb-4">
                {item.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 rounded bg-green-200 text-green-900"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* BUTTON */}
              <div className="flex gap-2">
                <button className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-green-200 hover:bg-green-400 transition">
                  <Github className="w-3 h-3" />
                  Code
                </button>

                <button className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-green-600 text-white hover:scale-105 transition">
                  <ExternalLink className="w-3 h-3" />
                  Demo
                </button>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function AboutSection() {
  const [open, setOpen] = useState<number | null>(0);

  const data = [
    {
      title: "Siapa Saya?",
      content:
        "Saya adalah developer yang fokus membangun web modern dengan pengalaman pengguna yang nyaman dan desain yang menarik.",
    },
    {
      title: "Apa yang Saya Kerjakan?",
      content:
        "Saya mengembangkan aplikasi web, UI interaktif, serta membuat konten digital berbasis teknologi.",
    },
    {
      title: "Goals Saya?",
      content:
        "Membangun produk digital yang impactful dan berkembang hingga ke level global.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-green-100 to-emerald-200 
      dark:from-green-950 dark:to-emerald-900"
    >
      <div className="max-w-4xl mx-auto px-4">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-center mb-12 text-green-900 dark:text-green-200"
        >
          About Me 🌿
        </motion.h2>

        {/* ACCORDION */}
        <div className="space-y-4">
          {data.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="
                rounded-xl overflow-hidden
                bg-white/70 dark:bg-zinc-900/70 backdrop-blur
                border border-green-200
                shadow-md
              "
            >
              {/* HEADER */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center p-4 font-semibold text-green-900 dark:text-green-200"
              >
                {item.title}

                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                >
                  <ChevronDown />
                </motion.div>
              </button>

              {/* CONTENT */}
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 pb-4 text-sm text-green-800"
                  >
                    {item.content}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
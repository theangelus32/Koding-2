import { useState } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { Mail, Instagram, MessageCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send("service_xxx", "template_xxx", form, "public_key_xxx")
      .then(() => {
        alert("Pesan terkirim 🚀");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => {
        alert("Gagal kirim ❌");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="
      py-20 
      bg-gradient-to-b 
      from-green-100 via-emerald-50 to-teal-200
      dark:from-green-950 dark:via-emerald-900 dark:to-teal-950
    "
    >
      <div className="max-w-2xl mx-auto px-4">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="
            text-3xl font-bold text-center mb-10 
            text-green-900 dark:text-green-200
          "
        >
          Contact Me
        </motion.h2>

        {/* FORM */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          onSubmit={sendEmail}
          className="
            space-y-4 
            bg-white/70 dark:bg-zinc-900/70 
            backdrop-blur 
            p-6 rounded-2xl shadow-xl
          "
        >

          {/* NAME */}
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Nama"
            className="
              w-full p-3 rounded-lg 
              border border-green-200 dark:border-zinc-700
              bg-white dark:bg-zinc-900
              text-black dark:text-white
              focus:outline-none focus:ring-2 focus:ring-green-400
            "
          />

          {/* EMAIL */}
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            className="
              w-full p-3 rounded-lg 
              border border-green-200 dark:border-zinc-700
              bg-white dark:bg-zinc-900
              text-black dark:text-white
              focus:outline-none focus:ring-2 focus:ring-green-400
            "
          />

          {/* MESSAGE */}
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Pesan"
            rows={4}
            className="
              w-full p-3 rounded-lg 
              border border-green-200 dark:border-zinc-700
              bg-white dark:bg-zinc-900
              text-black dark:text-white
              focus:outline-none focus:ring-2 focus:ring-green-400
            "
          />

          {/* BUTTON */}
          <button
            disabled={loading}
            className="
              w-full py-3 rounded-full font-medium
              bg-green-600 text-white
              hover:scale-105 hover:shadow-lg
              transition-all duration-300
            "
          >
            {loading ? "Mengirim..." : "Kirim Email"}
          </button>
        </motion.form>

        {/* SOCIAL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex justify-center gap-6 mt-8"
        >

          {/* EMAIL */}
          <a
            href="mailto:theangelus32@gmail.com"
            target="_blank"
            className="
              p-4 rounded-full 
              bg-white dark:bg-zinc-800
              shadow hover:scale-110 hover:shadow-lg
              transition
            "
          >
            <Mail className="text-green-700 dark:text-green-300" />
          </a>

          {/* INSTAGRAM */}
          <a
            href="https://instagram.com/Sternidius"
            target="_blank"
            className="
              p-4 rounded-full 
              bg-white dark:bg-zinc-800
              shadow hover:scale-110 hover:shadow-lg
              transition
            "
          >
            <Instagram className="text-pink-500" />
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/6281375459964"
            target="_blank"
            className="
              p-4 rounded-full 
              bg-white dark:bg-zinc-800
              shadow hover:scale-110 hover:shadow-lg
              transition
            "
          >
            <MessageCircle className="text-green-600" />
          </a>

        </motion.div>

      </div>
    </section>
  );
}
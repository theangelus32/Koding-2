import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="
      min-h-screen flex items-center 
      bg-gradient-to-br 
      from-green-100 via-emerald-50 to-teal-200
      dark:from-green-950 dark:via-emerald-900 dark:to-teal-950
    "
    >
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* FOTO */}
        <div className="w-80 h-80 md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-4 border-green-600 shadow-[0_0_40px_rgba(34,197,94,0.4)]">
          <img
            src="/profile.jpeg"
            className="w-full h-full object-cover"
          />
        </div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >

          <h1 className="text-4xl md:text-6xl font-bold text-green-900 dark:text-green-200 mb-4">
            Hauzan Asyraf
          </h1>

          <p className="text-green-800 dark:text-green-300 mb-6">
            Membangun produk digital modern dengan fokus pada performa,
            desain, dan pengalaman pengguna yang berdampak.
          </p>

          <div className="flex gap-3">

            <button className="
              px-6 py-2 rounded-full 
              bg-green-600 text-white 
              hover:scale-105 transition
            ">
              Projects
            </button>

            <button className="
              px-6 py-2 rounded-full 
              border border-green-600 
              text-green-800 dark:text-green-300
              hover:bg-green-600 hover:text-white
              transition
            ">
              Contact
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
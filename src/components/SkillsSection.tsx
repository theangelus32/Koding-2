import { motion } from "framer-motion";

const skills = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind", "TypeScript"]
  },
  {
    title: "UI/UX",
    items: ["Figma", "Design System", "Responsive"]
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "MongoDB"]
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="
      py-20 
      bg-gradient-to-b 
      from-green-100 to-emerald-200
      dark:from-green-950 dark:to-emerald-900
    "
    >
      <div className="max-w-6xl mx-auto px-4">

        <h2 className="text-3xl font-bold text-center mb-10 text-green-900 dark:text-green-200">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {skills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="
                p-6 rounded-xl 
                bg-white/70 dark:bg-zinc-900/70 
                backdrop-blur
                shadow-md
              "
            >
              <h3 className="font-bold mb-4 text-green-900 dark:text-green-200">
                {skill.title}
              </h3>

              {skill.items.map((item, j) => (
                <div key={j} className="mb-3">

                  <p className="text-sm mb-1 text-green-800 dark:text-green-300">
                    {item}
                  </p>

                  <div className="h-2 bg-gray-200 dark:bg-zinc-700 rounded">
                    <div className="h-2 bg-green-500 rounded w-[80%]" />
                  </div>

                </div>
              ))}

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
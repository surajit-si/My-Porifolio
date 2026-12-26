import { motion } from "framer-motion";
import { Layers, Database, Compass, CheckCircle } from "lucide-react";
import { fadeUp, stagger, EASE_OUT, lift, useHoverable } from "../lib/motion";

export default function Skills() {
  const hoverable = useHoverable();
  const skillCategories = [
    {
      title: "Frontend Tech",
      icon: <Layers className="w-5 h-5 text-accent-teal" />,
      skills: [
        { name: "Next JS", level: "84%" },
        { name: "React", level: "82%" },
        { name: "JavaScript (ES6+)", level: "76%" },
        { name: "Tailwind CSS", level: "95%" },
        { name: "HTML5 / CSS3", level: "90%" },
        { name: "Responsive Web Design", level: "78%" },
      ],
    },
    {
      title: "Backend & Database",
      icon: <Database className="w-5 h-5 text-accent-violet" />,
      skills: [
        { name: "Node.js", level: "72%" },
        { name: "Express", level: "80%" },
        { name: "MongoDB", level: "87%" },
        { name: "PostgreSQL", level: "65%" },
        { name: "Socket.IO", level: "80%" },
        { name: "REST APIs", level: "90%" },
      ],
    },
    {
      title: "Tools & Workflows",
      icon: <Compass className="w-5 h-5 text-yellow-400" />,
      skills: [
        { name: "Git & GitHub", level: "79%" },
        { name: "NPM & Bundlers", level: "80%" },
        { name: "Postman / REST clients", level: "90%" },
        { name: "Netlify / Vercel", level: "90%" },
        { name: "Environment Variables", level: "100%" },
        { name: "Docker", level: "40%" },
      ],
    },
  ];

  const bar = (level, delay) => ({
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 0.9, ease: EASE_OUT, delay },
    style: { transformOrigin: "left", width: level },
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col items-start text-left mb-16 space-y-3"
        >
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-2 text-accent-teal text-sm font-semibold tracking-wider font-mono"
          >
            <Layers className="w-4 h-4" />
            <span>02 // SKILLS & TECH</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            My Toolbox & Tech Stack
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="w-20 h-[3px] bg-accent-teal rounded-full"
          ></motion.div>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              whileHover={
                hoverable
                  ? { ...lift(4), transition: lift(4).transition }
                  : undefined
              }
              className="p-6 glass rounded-2xl border border-white/5 bg-gray-900/10 flex flex-col space-y-6 hover-glow"
            >
              {/* Category Title */}
              <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                <div className="p-2.5 rounded-lg bg-white/5">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4 text-left">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-300 font-medium font-mono flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-accent-teal" />
                        {skill.name}
                      </span>
                      <span className="text-gray-500 font-mono text-xs">
                        {skill.level}
                      </span>
                    </div>
                    {/* Visual Progress Bar — filled with scaleX so only transform runs */}
                    <div className="w-full h-1.5 bg-gray-950 rounded-full overflow-hidden">
                      <motion.div
                        {...bar(skill.level, 0.15 + sIdx * 0.06)}
                        className="h-full bg-gradient-to-r from-accent-teal to-accent-violet rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

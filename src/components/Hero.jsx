import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { fadeUp, stagger, lift, press, useHoverable } from "../lib/motion";

const roles = [
  "Full Stack AI Engineer",
  "JavaScript Specialist",
  "MERN Stack Developer",
  "Backend Engineer",
  "Frontend Engineer",
];

const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 1500;

/* Isolated so a 10–20Hz character tick re-renders only this span,
   never the rest of the hero (code window blur, stagger container). */
function Typewriter() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    let timer;

    if (isDeleting) {
      if (text.length === 0) {
        // finished deleting: advance to the next role and start typing
        timer = setTimeout(() => {
          setIsDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }, deletingSpeed);
      } else {
        timer = setTimeout(
          () => setText(role.slice(0, text.length - 1)),
          deletingSpeed,
        );
      }
    } else if (text.length === role.length) {
      // fully typed: hold, then start deleting
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else {
      timer = setTimeout(
        () => setText(role.slice(0, text.length + 1)),
        typingSpeed,
      );
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <span className="text-accent-teal">
      {text}
      {/* Blink lives on the caret element only — never the text */}
      <span
        className="caret-blink inline-block w-0 border-r-2 border-accent-teal"
        aria-hidden="true"
      ></span>
    </span>
  );
}

export default function Hero() {
  const hoverable = useHoverable();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Mesh Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-mesh-violet rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-mesh-teal rounded-full pointer-events-none z-0"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-teal/20 bg-accent-teal/5 text-accent-teal text-xs font-semibold uppercase tracking-wider font-mono"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Available for Freelance, Internships & Full-time</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-none"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-accent-teal via-accent-violet to-purple-500 bg-clip-text text-transparent drop-shadow-sm">
                Surajit Si
              </span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="h-10 text-xl sm:text-2xl font-mono text-gray-300 font-medium"
            >
              I am <Typewriter />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="max-w-xl text-base sm:text-lg text-gray-400 leading-relaxed"
            >
              I am Backend focused full stack developer with hands on experience
              building and deploying web applications using Node JS, Express JS,
              MongoDB, Reac, NextJS and Docker. I built Projects featuring
              authorization, password, hashing, present data and real time data
              with socket.io.
            </motion.p>

            {/* Social Links */}
            <motion.div variants={fadeUp} className="flex items-center gap-4">
              {[
                {
                  href: "https://github.com/surajit-si",
                  icon: <GithubIcon className="w-5 h-5" />,
                  label: "GitHub",
                },
                {
                  href: "https://www.linkedin.com/in/surajit-si-682bb03a2/",
                  icon: <LinkedinIcon className="w-5 h-5" />,
                  label: "LinkedIn",
                },
                {
                  href: "mailto:i.am.surajit.si@gmail.com",
                  icon: <Mail className="w-5 h-5" />,
                  label: "Email",
                },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.label === "Email" ? undefined : "_blank"}
                  rel={link.label === "Email" ? undefined : "noreferrer"}
                  className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20"
                  whileHover={
                    hoverable
                      ? { ...lift(3), transition: lift().transition }
                      : undefined
                  }
                  whileTap={hoverable ? press : undefined}
                >
                  {link.icon}
                  <span className="sr-only">{link.label}</span>
                </motion.a>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
            >
              <motion.a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent-teal text-gray-900 font-semibold text-sm group"
                whileHover={
                  hoverable
                    ? { y: -2, transition: lift().transition }
                    : undefined
                }
                whileTap={hoverable ? press : undefined}
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#console"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm"
                whileHover={
                  hoverable
                    ? { y: -2, transition: lift().transition }
                    : undefined
                }
                whileTap={hoverable ? press : undefined}
              >
                Interactive Console
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Visual Block */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.23, 1, 0.32, 1],
              delay: 0.35,
            }}
            className="lg:col-span-5 relative flex justify-center z-10"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-teal to-accent-violet opacity-20 blur-3xl -z-10 rounded-full"></div>

              {/* Premium Code Window — floats on the compositor after the entrance */}
              <div className="animate-float motion-reduce:animate-none">
                <div className="glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  {/* Window Header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-gray-950/60">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                      <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">
                      surajit_si.js
                    </span>
                    <div className="w-10"></div>
                  </div>

                  {/* Window Content */}
                  <div className="p-6 text-left font-mono text-xs sm:text-sm leading-relaxed text-gray-300 space-y-4">
                    <div>
                      <span className="text-purple-400">const</span> developer =
                      &#123;
                    </div>
                    <div className="pl-6">
                      name:{" "}
                      <span className="text-emerald-400">'Surajit Si'</span>,
                    </div>
                    <div className="pl-6">
                      role:{" "}
                      <span className="text-emerald-400">
                        'Backend Focused Full Stack Developer'
                      </span>
                      ,
                    </div>
                    <div className="pl-6">
                      skills: <span className="text-blue-400">[</span>
                      <span className="text-emerald-400">'MongoDB'</span>,{" "}
                      <span className="text-emerald-400">'Express JS'</span>,{" "}
                      <span className="text-emerald-400">'React JS'</span>,{" "}
                      <span className="text-emerald-400">'Redux'</span>,{" "}
                      <span className="text-emerald-400">'Next JS'</span>,{" "}
                      <span className="text-emerald-400">'Tailwind'</span>,{" "}
                      <span className="text-emerald-400">'Bootstrap'</span>,{" "}
                      <span className="text-emerald-400">'Node JS'</span>,{" "}
                      <span className="text-emerald-400">'Docker'</span>,{" "}
                      <span className="text-emerald-400">'PostgreSQL'</span>,{" "}
                      <span className="text-emerald-400">'Prisma'</span>,{" "}
                      <span className="text-emerald-400">'Git & Github'</span>
                      <span className="text-blue-400">]</span>,
                    </div>
                    <div className="pl-6">
                      passion:{" "}
                      <span className="text-emerald-400">
                        'Building scalable web architectures'
                      </span>
                      ,
                    </div>
                    <div className="pl-6">
                      philosophy:{" "}
                      <span className="text-emerald-400">
                        'Write clean, readable code'
                      </span>
                    </div>
                    <div>&#125;;</div>
                    <div className="pt-2 text-gray-500 text-xs">
                      // Ready to transform ideas into digital reality.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

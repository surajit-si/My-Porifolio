import { motion } from "framer-motion";
import { Briefcase, ExternalLink, Code, CheckCircle } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { fadeUp, stagger, EASE_OUT, lift, useHoverable } from "../lib/motion";

export default function Projects() {
  const hoverable = useHoverable();
  const projects = [
    {
      title: "BookLedger",
      subtitle: "Library management system.",
      desc: "A real life library management system apps with admin, staff, and member With authentication and authorization, database sync etc.",
      tags: [
        "NextJS",
        "Framer Motion",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma",
        "Redux Toolkit",
      ],
      github: "https://github.com/surajit-si/BookLedger",
      live: "https://book-ledger-woad.vercel.app/",
      image: "/BookLedger.png",
      features: [
        "Staff and Admin can add, edit and delete book.",
        "Secure user authentication using JWT and secure cookies.",
        "Staff and Admin can Authorate users and give them a member rank.",
      ],
    },
    {
      title: "Chatrix",
      subtitle: "Real-time Chat App",
      desc: "A Modern real time messaging platform built with React, NodeJS, Express, MongoDB, Socket.IO, Cloudinary, JWT and authentication.",
      tags: [
        "React",
        "Tailwind CSS",
        "Socket.IO",
        "Cloudinary",
        "JWT",
        "Vite",
        "CSS Grid",
        "SEO Optimized",
      ],
      github: "",
      FrontendSource:
        "https://github.com/surajit-si/Frontend-Chatrix-Modern-Real-Time-Communication-Platform",
      BackendSource:
        "https://github.com/surajit-si/Backend-Chatrix-Modern-Real-Time-Communication-Platform",
      live: "https://chatrix-app.netlify.app/",
      image: "/Chatrix.png",
      features: [
        "Real-time messaging with Socket.IO and instant updates.",
        "Secure user authentication using JWT and secure cookies.",
        "Media attachments support powered by Cloudinary.",
      ],
    },

    {
      title: "Advanced Todo App",
      subtitle: "Cloud Save Todos",
      desc: "A todo app with local storage and Cloud both features. If signed in, it will use database, but if not, it will use local storage.",
      tags: [
        "NextJS",
        "Framer Motion",
        "React",
        "Tailwind CSS",
        "Socket.IO",
        "MongoDB",
        "JWT",
      ],
      github: "https://github.com/surajit-si/Advanced-Todo-App",
      live: "https://surajit-todo-one.vercel.app/",
      image: "/TodoApp.png",
      features: [
        "A Todo App that uses local storage and database both features.",
        "Secure user authentication using JWT and secure cookies.",
      ],
    },

    {
      title: "Iron Syndicate",
      subtitle: "Premium Boutique Strength Gym landing page",
      desc: "Premium Boutique Strength Gym landing page featuring live occupancy feeds and raw styling.",
      tags: [],
      github: "https://github.com/surajit-si/Gym-Landing-Page",
      live: "https://ironsyndicate-app.netlify.app/",
      image: "/iron-syndicate.png",
      features: [
        "Premium Boutique Strength Gym landing page featuring live occupancy feeds and raw styling.",
        "Calculate BMR, body fat percentage, and body mass index.",
      ],
    },
  ];

  const fromSide = (index) => ({
    hidden: { opacity: 0, x: index % 2 === 1 ? 48 : -48 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: EASE_OUT },
    },
  });

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden bg-gray-950/20"
    >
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
            <Briefcase className="w-4 h-4" />
            <span>03 // FEATURED SHOWCASE</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            My Featured Projects
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="w-20 h-[3px] bg-accent-teal rounded-full"
          ></motion.div>
        </motion.div>

        {/* Projects List Mapping */}
        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Project Visual Preview (Browser Frame) */}
              <motion.div
                variants={fromSide(index)}
                className={`lg:col-span-6 relative ${
                  index % 2 === 1 ? "lg:order-2" : "order-2 lg:order-1"
                }`}
              >
                {/* Glowing Aura background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-teal to-accent-violet opacity-15 blur-3xl -z-10 rounded-full"></div>

                <motion.div
                  whileHover={
                    hoverable
                      ? {
                          scale: 1.02,
                          transition: {
                            duration: 0.35,
                            ease: EASE_OUT,
                          },
                        }
                      : undefined
                  }
                  className="glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl group"
                >
                  {/* Browser bar */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-gray-950/80">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">
                      {project.title} Preview
                    </span>
                    <div className="w-10"></div>
                  </div>

                  {/* Image Container */}
                  <div className="relative overflow-hidden aspect-[16/10] bg-gray-900 flex items-center justify-center">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.3 }}
                      variants={{
                        hidden: { scale: 1.08, opacity: 0.4 },
                        visible: {
                          scale: 1,
                          opacity: 1,
                          transition: {
                            duration: 1,
                            ease: EASE_OUT,
                            delay: 0.25,
                          },
                        },
                      }}
                      className="w-full h-full object-fill object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 to-transparent"></div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Project Details */}
              <motion.div
                variants={fromSide(index)}
                className={`lg:col-span-6 flex flex-col items-start text-left space-y-6 ${
                  index % 2 === 1 ? "lg:order-1" : "order-1 lg:order-2"
                }`}
              >
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-accent-teal/10 border border-accent-teal/20 text-accent-teal font-mono text-xs font-semibold">
                  <Code className="w-3.5 h-3.5" />
                  <span>FEATURED PROJECT {index + 1}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl font-extrabold text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm font-mono text-accent-violet font-semibold uppercase tracking-wider">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-base text-gray-400 leading-relaxed">
                  {project.desc}
                </p>

                {/* Features */}
                <div className="space-y-3 w-full">
                  <h4 className="text-xs font-mono font-semibold uppercase text-gray-300 tracking-wider">
                    Key Project Features:
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-400 flex items-start gap-2.5"
                      >
                        <CheckCircle className="w-4 h-4 text-accent-teal shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-gray-400 text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons with Conditional Source Logic */}
                <div className="flex flex-wrap items-center gap-3 pt-4 w-full">
                  {project.FrontendSource || project.BackendSource ? (
                    <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                      {project.FrontendSource && (
                        <motion.a
                          href={project.FrontendSource}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 px-4 py-3 flex-1 sm:flex-initial rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 font-semibold text-sm"
                          whileHover={
                            hoverable
                              ? { ...lift(2), transition: lift(2).transition }
                              : undefined
                          }
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Frontend Source</span>
                        </motion.a>
                      )}
                      {project.BackendSource && (
                        <motion.a
                          href={project.BackendSource}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 px-4 py-3 flex-1 sm:flex-initial rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 font-semibold text-sm"
                          whileHover={
                            hoverable
                              ? { ...lift(2), transition: lift(2).transition }
                              : undefined
                          }
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Backend Source</span>
                        </motion.a>
                      )}
                    </div>
                  ) : (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 font-semibold text-sm"
                      whileHover={
                        hoverable
                          ? { ...lift(2), transition: lift(2).transition }
                          : undefined
                      }
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Source Code</span>
                    </motion.a>
                  )}

                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto rounded-xl bg-accent-teal text-gray-900 font-semibold text-sm hover:bg-teal-400"
                    whileHover={
                      hoverable
                        ? { ...lift(2), transition: lift(2).transition }
                        : undefined
                    }
                  >
                    <span>Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

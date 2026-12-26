import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal as TerminalIcon,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { fadeUp, stagger, EASE_OUT } from "../lib/motion";

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "output",
      text: "Welcome to Surajit Si's Developer Terminal [Version 1.0.0]",
    },
    {
      type: "output",
      text: "Type 'help' to view all available commands and interactive sections.",
    },
    { type: "output", text: "" },
  ]);

  const logRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      const command = input.trim().toLowerCase();
      const newHistory = [
        ...history,
        { type: "input", text: `surajit_si@portfolio ~ % ${input}` },
      ];

      if (command === "clear") {
        setHistory([]);
        setInput("");
        return;
      }

      let output;

      switch (command) {
        case "help":
          output = `Available commands:
  about    - Discover Surajit's background and development philosophies.
  skills   - Lists core full stack technology metrics.
  projects - Displays active works and placeholders.
  connect  - Fetch direct email and active profiles (GitHub, LinkedIn).
  clear    - Clear all terminal output history.`;
          break;
        case "about":
          output = `Surajit Si | Full Stack Developer
------------------------------------
 I am a dedicated Full Stack Web Developer Focused on Backend who loves creating beautiful web applications that solve real-world problems. My journey into programming started from a deep curiosity about how digital interfaces work, which quickly grew into a passion for complete stack development.
Status: Open for Freelance, Internships & Full-time opportunities.`;
          break;
        case "skills":
          output = `Core Tech Capabilities:
-----------------------
- Languages: JavaScript, TypeScript, HTML5, CSS3
- Frontend: React, NextJS, Redux, Tailwind CSS, Bootstrap, Framer Motion
- Backend:  Node.js, Express, RESTful APIs, Socket.IO
- Database: MongoDB, Mongoose, PostgreSQL, Prisma, dynamic aggregations, Cloudinary
- Tools & Devlopment:   Docker, Git, GitHub, NPM, Postman, Vercel, Netlify, ENV`;
          break;
        case "projects":
          output = `Featured Project Showcase:
--------------------------
   1. BookLedger
   - Library management system.

   - Source Code: https://github.com/surajit-si/BookLedger
   - Live Site: https://book-ledger-woad.vercel.app/

   2. Chatrix
   - Real-time messaging platform built with React, NodeJS, Express, MongoDB, Socket.IO, Cloudinary, JWT, and authentication.

   - Frontend Source: https://github.com/surajit-si/Frontend-Chatrix-Modern-Real-Time-Communication-Platform
   - Backend Source: https://github.com/surajit-si/Backend-Chatrix-Modern-Real-Time-Communication-Platform
   - Live Site: https://chatrix-app.netlify.app/

   3 Advanced Todo App
      - A todo app with local storage and database both features. If signed in, it will use database, but if not, it will use local storage.

      Souece Code: https://github.com/surajit-si/Advanced-Todo-App
      Live Site: https://surajit-todo-one.vercel.app/

  4. Iron Syndicate
     - Premium Boutique Strength Gym landing page featuring live occupancy feeds and raw styling.
     - Source Code: https://github.com/surajit-si/Gym-Landing-Page
     - Live Site: https://ironsyndicate-app.netlify.app/`;

          break;
        case "connect":
          output = `Connect Channels:
-----------------
- Email:     i.am.surajit.si@gmail.com
- GitHub:    https://github.com/surajit-si
- LinkedIn:  https://www.linkedin.com/in/surajit-si-682bb03a2/`;
          break;
        case "":
          break;
        default:
          output = `Command not found: '${command}'. Type 'help' to show all valid commands.`;
      }

      if (output) {
        newHistory.push({ type: "output", text: output });
      }

      setHistory(newHistory);
      setInput("");
    }
  };

  return (
    <section
      id="console"
      className="py-24 relative overflow-hidden bg-gray-950/40"
    >
      {/* Visual background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mesh-teal rounded-full opacity-10 pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col items-start text-left mb-12 space-y-3"
        >
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-2 text-accent-teal text-sm font-semibold tracking-wider font-mono"
          >
            <TerminalIcon className="w-4 h-4" />
            <span>04 // SHELL INTERACTION</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Developer Console Shell
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-400 text-sm max-w-md text-left"
          >
            Interact with the portfolio directly using a mock Linux shell
            command prompt.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="w-20 h-[3px] bg-accent-teal rounded-full"
          ></motion.div>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          onClick={focusInput}
          className="glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col h-[450px] cursor-text bg-gray-950/75"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-gray-950/80 select-none">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-teal" />
              <span>bash - surajit@portfolio</span>
            </div>
            <div className="w-12"></div>
          </div>

          {/* Body Logs */}
          <div
            ref={logRef}
            className="flex-1 p-6 overflow-y-auto font-mono text-xs sm:text-sm text-left space-y-3 custom-scrollbar"
          >
            <AnimatePresence initial={false}>
              {history.map((log, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.25, ease: EASE_OUT },
                  }}
                  className="whitespace-pre-wrap leading-relaxed"
                >
                  {log.type === "input" ? (
                    <span className="text-accent-teal font-semibold">
                      {log.text}
                    </span>
                  ) : (
                    <span className="text-gray-300">{log.text}</span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Interactive Shell Input Line */}
          <div className="px-6 py-4 border-t border-white/5 bg-gray-950/60 flex items-center gap-2 font-mono text-xs sm:text-sm">
            <ChevronRight className="w-4 h-4 text-accent-teal" />
            <span className="text-accent-teal select-none">
              surajit_si@portfolio ~ %
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleCommand}
              className="flex-1 bg-transparent text-white border-none outline-none focus:ring-0 p-0 font-mono placeholder-gray-600"
              placeholder="type help..."
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            <span className="terminal-cursor"></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

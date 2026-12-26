import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";
import { EASE_OUT, useHoverable } from "../lib/motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hoverable = useHoverable();
  const reduce = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Console", href: "#console" },
    { name: "Contact", href: "#contact" },
  ];

  const menuMotion = {
    initial: { opacity: 0, y: reduce ? 0 : -16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -12 },
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: reduce ? 0 : -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className={`fixed top-0 left-0 w-full z-50 ${
        scrolled ? "glass-nav py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 text-white font-mono font-bold text-xl group">
            <motion.span
              className="text-accent-teal"
              whileHover={
                hoverable
                  ? { rotate: 12, transition: { duration: 0.2, ease: EASE_OUT } }
                  : undefined
              }
            >
              <Code2 className="w-6 h-6" />
            </motion.span>
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Surajit
            </span>
            <span className="text-accent-teal">.dev</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-white font-medium text-sm transition-colors duration-200 relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent-teal transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a
              href="#contact"
              className="px-4 py-2 rounded-full border border-accent-teal/30 hover:border-accent-teal text-accent-teal hover:text-white font-medium text-sm transition-all duration-300 hover:shadow-[0_0_15px_rgba(20,184,166,0.3)] bg-accent-teal/5"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2 focus:outline-none"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? "x" : "menu"}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                >
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu — slides from the trigger, exits the same way */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden absolute w-full pt-2 mx-4"
            initial={menuMotion.initial}
            animate={menuMotion.animate}
            exit={menuMotion.exit}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <div className="px-4 pb-6 space-y-3 glass rounded-2xl shadow-xl">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: reduce ? 0 : -12 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.05 + i * 0.03 } }}
                  className="block px-3 py-2.5 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors duration-200"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, x: reduce ? 0 : -12 }}
                animate={{ opacity: 1, x: 0, transition: { delay: 0.05 + navLinks.length * 0.03 } }}
                className="block text-center px-4 py-3 rounded-xl border border-accent-teal/30 text-accent-teal font-medium hover:bg-accent-teal hover:text-white transition-colors duration-300"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

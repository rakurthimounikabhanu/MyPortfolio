
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-3xl font-serif font-bold text-[#D4AF37] tracking-wider">
          MB<span className="text-white">.</span>
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-300 hover:text-[#D4AF37] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Download CV */}
        <a
          href="/resume.pdf"
          download
          className="hidden lg:flex items-center gap-2 border border-[#D4AF37] text-[#D4AF37] px-5 py-2.5 rounded-full hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
        >
          <Download size={17} />
          Download CV
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-[#D4AF37]"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#080808] border-t border-[#D4AF37]/20"
          >
            <div className="flex flex-col px-8 py-5 gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 text-[#D4AF37]"
              >
                <Download size={17} />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
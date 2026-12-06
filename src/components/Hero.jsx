import { motion } from "framer-motion";
import {
  ArrowRight,
  Send,
  Code2,
  BrainCircuit,
  Trophy,
  Sparkles,
  Download,
} from "lucide-react";

const stats = [
  {
    icon: Code2,
    value: "03+",
    label: "Projects",
  },
  {
    icon: BrainCircuit,
    value: "AI + Web",
    label: "Focus",
  },
  {
    icon: Trophy,
    value: "Always",
    label: "Learning",
  },
];

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#050505] flex flex-col justify-center pt-28"
    >
      {/* Background glow */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-6 md:px-10 grid lg:grid-cols-2 items-center gap-12 relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-start"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 border border-[#D4AF37]/40 bg-[#D4AF37]/5 px-5 py-2 rounded-full mb-7">
            <Sparkles size={16} className="text-[#F5D76E]" />
            <span className="text-[#F5D76E] text-xs md:text-sm tracking-widest uppercase">
              AI & Full-Stack Developer
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-serif font-bold leading-[1.12] text-white">
            Building
            <br />
            <span className="gold-text">Intelligent</span>
            <br />
            Digital Experiences.
          </h1>

          {/* Introduction */}
          <p className="mt-7 text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
            I'm{" "}
            <span className="text-[#F5D76E] font-semibold">
              Mounika Bhanu
            </span>
            {" "}— a Computer Science student exploring AI,
            Generative AI, LLMs and full-stack development.
            I love turning ideas into meaningful digital
            experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-5 mt-9">

            {/* Explore Work */}
            <a
              href="#projects"
              className="gold-button flex items-center gap-3 px-7 py-4 rounded-full font-semibold text-black"
            >
              Explore My Work
              <ArrowRight size={19} />
            </a>

            {/* Download Resume */}
            <a
              href="/resume.pdf"
              download="Mounika_Bhanu_Resume.pdf"
              className="hero-resume-btn"
            >
              <Download size={19} />
              Download Resume
            </a>

            {/* Contact */}
            <a
              href="#contact"
              className="flex items-center gap-3 text-[#F5D76E] font-semibold border-b border-[#D4AF37]/60 pb-2 hover:text-white transition duration-300"
            >
              Let's Connect
              <Send size={17} />
            </a>

          </div>
        </motion.div>

        {/* RIGHT PROFILE VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative flex items-center justify-center h-[380px] md:h-[500px]"
        >
          <div className="orbital-scene">

            {/* Central Glow */}
            <div className="orbit-core" />

            {/* Golden Orbital Rings */}
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />

            {/* Profile Picture */}
            <div className="hero-profile-wrapper">
              <img
                src="/profile.png"
                alt="Mounika Bhanu"
                className="hero-profile-image"
              />
            </div>

            {/* Floating Particles */}
            <span className="particle particle-one" />
            <span className="particle particle-two" />
            <span className="particle particle-three" />
            <span className="particle particle-four" />

          </div>

          <div className="absolute bottom-2 text-center">
            <p className="text-[#D4AF37] tracking-[0.4em] text-xs uppercase">
              Creativity • Technology • Innovation
            </p>
          </div>
        </motion.div>

      </div>

      {/* STATISTICS */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="max-w-5xl w-full mx-auto mt-12 md:mt-8 px-6 pb-10 grid grid-cols-3 gap-4 border-t border-[#D4AF37]/20 pt-8"
      >
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left"
            >
              <div className="border border-[#D4AF37]/40 rounded-full p-3">
                <Icon
                  className="text-[#D4AF37]"
                  size={23}
                />
              </div>

              <div>
                <h3 className="text-lg md:text-2xl font-serif text-[#F5D76E]">
                  {item.value}
                </h3>

                <p className="text-gray-400 text-xs md:text-sm">
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Hero;

import { motion } from "framer-motion";
import {
  GraduationCap,
  BrainCircuit,
  Code2,
  Lightbulb,
  Rocket,
  Target,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const journey = [
  {
    icon: BrainCircuit,
    title: "AI & Generative AI",
    description:
      "Exploring Generative AI, LLMs, AI agents and intelligent application development.",
    tag: "AI Exploration",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building web applications and learning frontend, backend and database technologies.",
    tag: "Development",
  },
  {
    icon: Rocket,
    title: "Building Real Projects",
    description:
      "Turning ideas into practical projects through experimentation, problem-solving and continuous learning.",
    tag: "Hands-on Learning",
  },
];

const strengths = [
  "Continuous learner",
  "Problem-solving mindset",
  "Creative thinking",
  "Adaptability",
];

function About() {
  return (
    <section
      id="about"
      className="relative bg-[#080808] py-28 px-6 md:px-10 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-[#D4AF37]/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[#D4AF37] uppercase tracking-[0.35em] text-xs mb-4">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-6xl font-serif text-white">
            About <span className="gold-text">Me.</span>
          </h2>

          <div className="w-20 h-[2px] bg-[#D4AF37] mt-6" />
        </motion.div>

        {/* Main Profile Layout */}
        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <h3 className="text-2xl md:text-3xl font-serif text-white mb-6">
              Hello, I'm{" "}
              <span className="gold-text">Mounika Bhanu.</span>
            </h3>

            <p className="text-gray-400 leading-8 text-base md:text-lg mb-5">
              I'm a third-year B.Tech student specializing in
              Computer Science and Engineering – Artificial
              Intelligence and Data Science.
            </p>

            <p className="text-gray-400 leading-8 text-base md:text-lg mb-5">
              My journey in technology is driven by curiosity
              and a passion for building meaningful solutions.
              I'm currently exploring Generative AI, Large
              Language Models, AI agents and full-stack development.
            </p>

            <p className="text-gray-400 leading-8 text-base md:text-lg mb-9">
              I enjoy learning new technologies, experimenting
              with ideas and developing practical applications
              that solve real-world problems. My goal is to
              grow as an AI and Full-Stack Developer.
            </p>

            {/* Education Card */}
            <div className="about-glass-card p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-icon-box">
                  <GraduationCap size={25} />
                </div>

                <div>
                  <p className="text-[#D4AF37] text-xs uppercase tracking-widest">
                    Education
                  </p>
                  <h4 className="text-white text-lg font-semibold">
                    Academic Journey
                  </h4>
                </div>
              </div>

              <h4 className="text-white text-lg font-semibold">
                B.Tech – CSE (AI & DS)
              </h4>

              <p className="text-gray-400 mt-2">
                BVCITS
              </p>

              <p className="text-[#D4AF37] text-sm mt-3">
                III Year • Undergraduate
              </p>
            </div>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="profile-gold-card p-7 md:p-9 rounded-3xl relative overflow-hidden">

              <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#D4AF37]/10 blur-3xl rounded-full" />

              <div className="relative z-10">

                <div className="w-20 h-20 rounded-2xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 flex items-center justify-center mb-7">
                  <span className="text-3xl font-serif text-[#F5D76E]">
                    MB
                  </span>
                </div>

                <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
                  My Identity
                </p>

                <h3 className="text-3xl font-serif text-white mb-2">
                  Mounika Bhanu
                </h3>

                <p className="text-gray-400 mb-7">
                  AI & Full-Stack Developer
                </p>

                <div className="h-px bg-[#D4AF37]/20 mb-7" />

                <div className="space-y-5">

                  <div className="flex items-center gap-3">
                    <BrainCircuit className="text-[#D4AF37]" size={20} />
                    <span className="text-gray-300 text-sm">
                      Artificial Intelligence
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Code2 className="text-[#D4AF37]" size={20} />
                    <span className="text-gray-300 text-sm">
                      Full-Stack Development
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Lightbulb className="text-[#D4AF37]" size={20} />
                    <span className="text-gray-300 text-sm">
                      Innovation & Creativity
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Target className="text-[#D4AF37]" size={20} />
                    <span className="text-gray-300 text-sm">
                      Continuous Improvement
                    </span>
                  </div>

                </div>

                <div className="mt-9 pt-6 border-t border-[#D4AF37]/20">
                  <div className="flex items-center gap-2 text-[#F5D76E]">
                    <Sparkles size={17} />
                    <span className="text-sm tracking-wide">
                      Learning. Building. Growing.
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>

        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-serif text-white mb-7">
            What Defines <span className="gold-text">Me?</span>
          </h3>

          <div className="flex flex-wrap gap-3">
            {strengths.map((strength, index) => (
              <motion.div
                key={strength}
                whileHover={{ y: -5, borderColor: "#D4AF37" }}
                className="strength-chip"
              >
                <Sparkles size={15} />
                {strength}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Journey Cards */}
        <div className="mt-20">

          <div className="mb-10">
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              My Journey
            </p>

            <h3 className="text-3xl md:text-4xl font-serif text-white">
              Exploring. <span className="gold-text">Creating.</span> Growing.
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                  className="about-journey-card p-7 rounded-2xl"
                >
                  <div className="flex items-center justify-between mb-7">
                    <div className="gold-icon-box">
                      <Icon size={24} />
                    </div>

                    <ArrowUpRight
                      size={21}
                      className="text-[#D4AF37]"
                    />
                  </div>

                  <p className="text-[#D4AF37] text-xs tracking-widest uppercase mb-3">
                    {item.tag}
                  </p>

                  <h4 className="text-xl font-serif text-white mb-4">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 text-sm leading-7">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
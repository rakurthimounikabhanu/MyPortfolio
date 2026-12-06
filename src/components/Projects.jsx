
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Sprout,
  Camera,
  Sparkles,
  Code2,
  Layers3,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Krushi AI",
    subtitle: "Smart Agriculture Platform",
    description:
      "An AI-powered farming platform designed to help farmers make smarter agricultural decisions through intelligent assistance and useful farming insights.",
    features: [
      "AI Crop Disease Detection",
      "Farming AI Chatbot",
      "Weather & Market Prices",
      "Crop Cost Calculator",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini AI",
      "Firebase",
    ],
    category: "AI + Full Stack",
    icon: Sprout,
    accent: "green",
    gradient:
      "linear-gradient(145deg, #172017, #0a0d0a 70%)",
  },
  {
    number: "02",
    title: "AI Mystery Room",
    subtitle: "Interactive AI Investigation Game",
    description:
      "An interactive mystery-solving experience where AI generates investigation stories, suspects and digital evidence. Players analyze clues and identify the culprit.",
    features: [
      "AI-Generated Cases",
      "Digital Evidence",
      "Interactive Investigation",
      "Culprit Selection",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini AI",
    ],
    category: "AI + MERN",
    icon: BrainCircuit,
    accent: "purple",
    gradient:
      "linear-gradient(145deg, #201529, #0d0911 70%)",
  },
  {
    number: "03",
    title: "MacroSnap",
    subtitle: "AI Food Image Analyzer",
    description:
      "An AI-powered food analysis application built to explore image-based food understanding and nutrition-focused insights.",
    features: [
      "Food Image Analysis",
      "AI Integration",
      "Interactive Application",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "Google GenAI",
      "Twilio",
    ],
    category: "AI Application",
    icon: Camera,
    accent: "orange",
    gradient:
      "linear-gradient(145deg, #261b10, #100b07 70%)",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-[#080808] py-28 px-6 md:px-10 overflow-hidden"
    >
      <div className="absolute top-20 left-0 w-80 h-80 bg-[#D4AF37]/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[#D4AF37] text-xs uppercase tracking-[0.35em] mb-4">
            Things I've Created
          </p>

          <h2 className="text-4xl md:text-6xl font-serif text-white">
            Featured <span className="gold-text">Projects.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mt-6 leading-7">
            A collection of ideas transformed into practical
            applications through AI, experimentation and
            full-stack development.
          </p>

          <div className="w-20 h-[2px] bg-[#D4AF37] mt-7" />
        </motion.div>

        {/* PROJECT COUNT */}
        <div className="flex items-center justify-between mb-9">
          <p className="text-gray-400 text-sm">
            Selected Projects
          </p>

          <div className="flex items-center gap-2 text-[#D4AF37] text-xs">
            <Sparkles size={15} />
            Building Ideas Into Reality
          </div>
        </div>

        {/* PROJECT CARDS */}
        <div className="grid lg:grid-cols-2 gap-7">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -7 }}
                className={`project-card project-${project.accent} rounded-3xl overflow-hidden`}
              >

                {/* VISUAL AREA */}
                <div
                  className="project-visual relative flex items-center justify-center h-64 md:h-72 overflow-hidden"
                  style={{ background: project.gradient }}
                >
                  <div className="project-glow" />

                  <div className="project-orbit project-orbit-one" />
                  <div className="project-orbit project-orbit-two" />

                  <div className="project-icon">
                    <Icon size={66} strokeWidth={1.2} />
                  </div>

                  <span className="absolute top-6 left-7 text-white/60 text-sm tracking-[0.3em]">
                    PROJECT {project.number}
                  </span>

                  <span className="absolute top-6 right-7 project-category">
                    {project.category}
                  </span>

                  <div className="absolute bottom-5 right-7 text-white/30">
                    <Layers3 size={25} />
                  </div>
                </div>

                {/* PROJECT INFORMATION */}
                <div className="p-7 md:p-9">

                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase mb-2">
                        {project.subtitle}
                      </p>

                      <h3 className="text-3xl font-serif text-white">
                        {project.title}
                      </h3>
                    </div>

                    <div className="project-number">
                      {project.number}
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm leading-7 mb-7">
                    {project.description}
                  </p>

                  {/* FEATURES */}
                  <div className="mb-7">
                    <h4 className="text-white text-sm font-semibold mb-4">
                      Key Features
                    </h4>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {project.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-gray-400 text-xs"
                        >
                          <Sparkles
                            size={13}
                            className="text-[#D4AF37] shrink-0"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TECHNOLOGIES */}
                  <div className="border-t border-[#D4AF37]/20 pt-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Code2
                        size={16}
                        className="text-[#D4AF37]"
                      />
                      <h4 className="text-white text-sm font-semibold">
                        Technologies Used
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="project-tech"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 text-sm">
            Every project is an opportunity to learn something new.
          </p>

          <h3 className="text-2xl md:text-3xl font-serif gold-text mt-3">
            More Ideas. More Innovation.
          </h3>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
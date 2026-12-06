
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Globe,
  Server,
  BrainCircuit,
  Wrench,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  "All",
  "Programming",
  "Frontend",
  "Backend",
  "AI & GenAI",
  "Tools",
];

const skills = [
  // PROGRAMMING
  {
    name: "Python",
    category: "Programming",
    status: "Fundamentals",
    description: "Learning core Python programming concepts.",
    icon: "PY",
  },
  {
    name: "JavaScript",
    category: "Programming",
    status: "Learning",
    description: "Building programming logic and interactive web features.",
    icon: "JS",
  },

  // FRONTEND
  {
    name: "HTML",
    category: "Frontend",
    status: "Learning",
    description: "Creating structured and semantic web pages.",
    icon: "HTML",
  },
  {
    name: "CSS",
    category: "Frontend",
    status: "Learning",
    description: "Styling responsive and modern user interfaces.",
    icon: "CSS",
  },
  {
    name: "React.js",
    category: "Frontend",
    status: "Learning",
    description: "Building component-based web applications.",
    icon: "RE",
  },

  // BACKEND
  {
    name: "Node.js",
    category: "Backend",
    status: "Learning",
    description: "Exploring server-side JavaScript development.",
    icon: "NO",
  },
  {
    name: "Express.js",
    category: "Backend",
    status: "Learning",
    description: "Building backend APIs and application routes.",
    icon: "EX",
  },
  {
    name: "MongoDB",
    category: "Backend",
    status: "Project Experience",
    description: "Working with databases in full-stack projects.",
    icon: "DB",
  },

  // AI & GENERATIVE AI
  {
    name: "Generative AI",
    category: "AI & GenAI",
    status: "Learning",
    description: "Exploring generative AI models and applications.",
    icon: "AI",
  },
  {
    name: "LLMs",
    category: "AI & GenAI",
    status: "Learning",
    description: "Understanding large language models and their applications.",
    icon: "LLM",
  },
  {
    name: "AI Agents",
    category: "AI & GenAI",
    status: "Exploring",
    description: "Experimenting with intelligent agents and AI workflows.",
    icon: "AG",
  },
  {
    name: "Workflow Automation",
    category: "AI & GenAI",
    status: "Project Experience",
    description: "Creating automated workflows using AI tools.",
    icon: "AUTO",
  },

  // TOOLS
  {
    name: "Git & GitHub",
    category: "Tools",
    status: "Learning",
    description: "Version control and project collaboration.",
    icon: "GH",
  },
  {
    name: "VS Code",
    category: "Tools",
    status: "Using",
    description: "My primary code editor for development.",
    icon: "VS",
  },
  {
    name: "Firebase",
    category: "Tools",
    status: "Project Experience",
    description: "Using Firebase services in application projects.",
    icon: "FB",
  },
  {
    name: "n8n",
    category: "Tools",
    status: "Project Experience",
    description: "Building automation workflows and AI integrations.",
    icon: "N8N",
  },
];

const categoryDetails = [
  {
    name: "Programming",
    icon: Code2,
    description: "Programming fundamentals and coding logic.",
  },
  {
    name: "Frontend",
    icon: Globe,
    description: "Creating modern and responsive interfaces.",
  },
  {
    name: "Backend",
    icon: Server,
    description: "Server-side development and databases.",
  },
  {
    name: "AI & GenAI",
    icon: BrainCircuit,
    description: "Exploring intelligent applications and AI systems.",
  },
  {
    name: "Tools",
    icon: Wrench,
    description: "Development tools and productivity platforms.",
  },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter(
          (skill) => skill.category === activeCategory
        );

  return (
    <section
      id="skills"
      className="relative bg-[#050505] py-28 px-6 md:px-10 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-[#D4AF37]/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-[#D4AF37] text-xs uppercase tracking-[0.35em] mb-4">
            My Technical Expertise
          </p>

          <h2 className="text-4xl md:text-6xl font-serif text-white">
            Skills & <span className="gold-text">Technologies.</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl leading-7">
            Technologies I'm learning, exploring and using
            to transform ideas into practical digital solutions.
          </p>

          <div className="w-20 h-[2px] bg-[#D4AF37] mt-7" />
        </motion.div>

        {/* CATEGORY OVERVIEW */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-14">
          {categoryDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="skill-category-card p-5 rounded-xl"
              >
                <Icon size={26} className="text-[#D4AF37] mb-4" />

                <h3 className="text-white font-semibold mb-2">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-xs leading-5">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`skill-filter ${
                activeCategory === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* SKILL COUNT */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-400 text-sm">
            Showing{" "}
            <span className="text-[#F5D76E] font-semibold">
              {filteredSkills.length}
            </span>{" "}
            technologies
          </p>

          <div className="flex items-center gap-2 text-[#D4AF37] text-xs">
            <Sparkles size={15} />
            My Learning Journey
          </div>
        </div>

        {/* SKILL CARDS */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.035,
                }}
                whileHover={{ y: -7 }}
                className="skill-card p-6 rounded-2xl"
              >
                <div className="flex items-center justify-between mb-7">
                  <div className="skill-logo">
                    {skill.icon}
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-[#D4AF37]/60"
                  />
                </div>

                <h3 className="text-white text-xl font-serif mb-2">
                  {skill.name}
                </h3>

                <p className="text-gray-500 text-xs mb-5 leading-6 min-h-12">
                  {skill.description}
                </p>

                <div className="border-t border-[#D4AF37]/15 pt-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      size={15}
                      className="text-[#D4AF37]"
                    />

                    <span className="text-[#E6CB83] text-xs">
                      {skill.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 text-sm md:text-base">
            Every technology I learn is another step towards
          </p>

          <h3 className="text-2xl md:text-3xl font-serif gold-text mt-3">
            Building Something Extraordinary.
          </h3>
        </div>

      </div>
    </section>
  );
}

export default Skills;
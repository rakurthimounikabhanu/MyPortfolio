
import { motion } from "framer-motion";
import {
  GraduationCap,
  Users,
  BrainCircuit,
  Award,
  Rocket,
  Sparkles,
  CalendarDays,
  ArrowUpRight,
  Trophy,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "NxtWave",
    role: "Technology Learning Journey",
    type: "Learning & Development",
    description:
      "Developing my technical foundation through structured learning, practical coding exercises and hands-on projects. Exploring Generative AI, LLMs and application development.",
    highlights: [
      "Programming and development learning",
      "Generative AI and LLM exploration",
      "Practical AI and automation projects",
    ],
    icon: GraduationCap,
    status: "Ongoing",
  },
  {
    number: "02",
    title: "L&L AI Solutions",
    role: "Campus Ambassador Activities",
    type: "Community Engagement",
    description:
      "Engaging with students and promoting technology learning opportunities, including introductory Python learning initiatives.",
    highlights: [
      "Student engagement",
      "Technology course promotion",
      "Campus outreach",
    ],
    icon: Users,
    status: "Campus Activities",
  },
  {
    number: "03",
    title: "Google Gemini",
    role: "Campus AI Event Activity",
    type: "Event & Community Engagement",
    description:
      "Contributed to organizing a Google Gemini student event at college, helping create awareness about AI and encouraging student participation.",
    highlights: [
      "120 student signups",
      "Campus event coordination",
      "Student participation and feedback",
    ],
    icon: BrainCircuit,
    status: "Event Conducted",
  },
];

const achievements = [
  {
    icon: Trophy,
    number: "01",
    title: "Academic Topper",
    subtitle: "BVCITS • Academic Year 2024–25",
    description:
      "Recognized as an academic topper during the 2024–25 academic year.",
  },
  {
    icon: Users,
    number: "02",
    title: "120 Student Signups",
    subtitle: "Google Gemini Campus Event",
    description:
      "Contributed to a campus AI event that received 120 student signups.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "AI Project Building",
    subtitle: "Practical Learning",
    description:
      "Exploring AI applications, agents and workflow automation through hands-on projects.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-[#050505] py-28 px-6 md:px-10 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-32 right-0 w-80 h-80 bg-[#D4AF37]/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="text-[#D4AF37] text-xs uppercase tracking-[0.35em] mb-4">
            My Professional Journey
          </p>

          <h2 className="text-4xl md:text-6xl font-serif text-white">
            Experience & <span className="gold-text">Achievements.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mt-6 leading-7">
            Every experience, opportunity and achievement
            is a step forward in my journey of learning,
            building and growing in technology.
          </p>

          <div className="w-20 h-[2px] bg-[#D4AF37] mt-7" />
        </motion.div>

        {/* TIMELINE */}
        <div className="relative max-w-5xl mx-auto">

          {/* GOLD TIMELINE LINE */}
          <div className="experience-timeline-line" />

          <div className="space-y-14">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -45 : 45,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className={`relative flex ${
                    index % 2 === 0
                      ? "md:justify-start"
                      : "md:justify-end"
                  }`}
                >

                  {/* TIMELINE DOT */}
                  <div className="experience-timeline-dot">
                    <span />
                  </div>

                  {/* EXPERIENCE CARD */}
                  <div className="experience-card w-full md:w-[46%] p-7 md:p-8 rounded-2xl">

                    <div className="flex justify-between items-start gap-3 mb-7">
                      <div className="experience-icon">
                        <Icon size={25} />
                      </div>

                      <span className="experience-status">
                        {item.status}
                      </span>
                    </div>

                    <p className="text-[#D4AF37] text-xs uppercase tracking-[0.2em] mb-3">
                      {item.type}
                    </p>

                    <h3 className="text-2xl md:text-3xl font-serif text-white mb-2">
                      {item.title}
                    </h3>

                    <h4 className="text-[#E6CB83] text-sm mb-5">
                      {item.role}
                    </h4>

                    <p className="text-gray-400 text-sm leading-7 mb-7">
                      {item.description}
                    </p>

                    <div className="border-t border-[#D4AF37]/20 pt-6">
                      <p className="text-white text-sm font-semibold mb-4">
                        Highlights
                      </p>

                      <div className="space-y-3">
                        {item.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-center gap-3 text-gray-400 text-xs"
                          >
                            <Sparkles
                              size={14}
                              className="text-[#D4AF37] shrink-0"
                            />
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="mt-32">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4">
              Milestones That Matter
            </p>

            <h3 className="text-3xl md:text-5xl font-serif text-white">
              My <span className="gold-text">Achievements.</span>
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -7 }}
                  className="achievement-card p-7 rounded-2xl"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="experience-icon">
                      <Icon size={25} />
                    </div>

                    <span className="text-[#D4AF37]/40 font-serif text-2xl">
                      {item.number}
                    </span>
                  </div>

                  <h4 className="text-xl font-serif text-white mb-3">
                    {item.title}
                  </h4>

                  <p className="text-[#D4AF37] text-xs mb-4">
                    {item.subtitle}
                  </p>

                  <p className="text-gray-400 text-sm leading-7">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CLOSING MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Award
            size={35}
            className="text-[#D4AF37] mx-auto mb-5"
          />

          <h3 className="text-2xl md:text-3xl font-serif gold-text">
            The Journey Is Just Beginning.
          </h3>

          <p className="text-gray-400 text-sm mt-4">
            Learning today. Building tomorrow. Creating impact.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;

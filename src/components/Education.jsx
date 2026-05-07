import { motion } from "framer-motion";
import { GraduationCap, Star, Calendar } from "lucide-react";
import { education } from "../data/portfolio";

const levels = [
  {
    accent: "from-violet-500/20 to-blue-500/20",
    border: "border-violet-400/25",
    iconBg: "bg-violet-500/15",
    iconBorder: "border-violet-400/30",
    iconText: "text-violet-400",
    schoolText: "text-violet-300",
    glow: "rgba(139,92,246,0.12)",
  },
  {
    accent: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-400/25",
    iconBg: "bg-blue-500/15",
    iconBorder: "border-blue-400/30",
    iconText: "text-blue-400",
    schoolText: "text-blue-300",
    glow: "rgba(96,165,250,0.12)",
  },
  {
    accent: "from-cyan-500/20 to-teal-500/20",
    border: "border-cyan-400/25",
    iconBg: "bg-cyan-500/15",
    iconBorder: "border-cyan-400/30",
    iconText: "text-cyan-400",
    schoolText: "text-cyan-300",
    glow: "rgba(34,211,238,0.10)",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding max-w-6xl mx-auto">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14"
      >
        <p className="section-label">Background</p>
        <h2 className="text-4xl font-bold">
          <span className="gradient-text">Education</span>
        </h2>
        <div className="glow-divider mt-4" />
      </motion.div>

      <div className="max-w-2xl mx-auto flex flex-col gap-5">
        {education.map((edu, i) => {
          const c = levels[i] || levels[0];
          return (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -5,
                boxShadow: `0 20px 56px ${c.glow}`,
                transition: { type: "spring", stiffness: 280, damping: 22 },
              }}
              className={`relative overflow-hidden rounded-2xl border ${c.border} p-6 flex gap-5 items-start`}
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Gradient accent background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${c.accent} opacity-40 pointer-events-none`}
              />

              {/* Left glow bar */}
              <div
                className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b ${c.accent}`}
              />

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: -10, scale: 1.12 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`relative z-10 p-3 rounded-xl ${c.iconBg} border ${c.iconBorder} ${c.iconText} shrink-0`}
              >
                <GraduationCap size={20} />
              </motion.div>

              {/* Content */}
              <div className="relative z-10 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-white text-sm leading-snug">
                    {edu.degree}
                  </h3>
                  <span className="flex items-center gap-1 text-xs text-white/35 shrink-0">
                    <Calendar size={10} />
                    {edu.year}
                  </span>
                </div>

                <p className={`text-sm font-medium mb-3 ${c.schoolText}`}>
                  {edu.school}
                </p>

                {/* Score badge */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 mb-3">
                  <Star size={11} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-semibold text-yellow-300">
                    {edu.gpa.includes("%") ? edu.gpa : `CGPA: ${edu.gpa}`}
                  </span>
                </div>

                {edu.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {edu.highlights.map((h) => (
                      <motion.span
                        key={h}
                        whileHover={{ scale: 1.06 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/55 hover:text-white/80 hover:border-white/20 transition-colors cursor-default"
                      >
                        {h}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

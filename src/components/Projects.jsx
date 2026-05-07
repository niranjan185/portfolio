import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { projects } from "../data/portfolio";

const tagColors = {
  "PHP":         "bg-violet-500/10 border-violet-400/25 text-violet-300",
  "MySQL":       "bg-blue-500/10 border-blue-400/25 text-blue-300",
  "JavaScript":  "bg-yellow-500/10 border-yellow-400/25 text-yellow-300",
  "HTML":        "bg-orange-500/10 border-orange-400/25 text-orange-300",
  "CSS":         "bg-blue-400/10 border-blue-300/25 text-blue-200",
  "Bootstrap":   "bg-purple-500/10 border-purple-400/25 text-purple-300",
  "Python":      "bg-green-500/10 border-green-400/25 text-green-300",
  "NumPy":       "bg-cyan-500/10 border-cyan-400/25 text-cyan-300",
  "pandas":      "bg-teal-500/10 border-teal-400/25 text-teal-300",
  "matplotlib":  "bg-pink-500/10 border-pink-400/25 text-pink-300",
  "Jupyter":     "bg-orange-500/10 border-orange-400/25 text-orange-300",
  "Java":        "bg-red-500/10 border-red-400/25 text-red-300",
  "OOP":         "bg-purple-500/10 border-purple-400/25 text-purple-300",
  "Eclipse":     "bg-indigo-500/10 border-indigo-400/25 text-indigo-300",
};
const defaultTag = "bg-white/5 border-white/15 text-white/55";

function ProjectCard({ project, index }) {
  const isFeatured = project.featured;
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -8,
        boxShadow: isFeatured ? "0 28px 70px rgba(96,165,250,0.18)" : "0 20px 56px rgba(96,165,250,0.1)",
        transition: { type: "spring", stiffness: 280, damping: 22 },
      }}
      className="relative overflow-hidden rounded-2xl flex flex-col gap-4 group p-6"
      style={{
        background: isFeatured ? "rgba(96,165,250,0.04)" : "rgba(255,255,255,0.03)",
        border: isFeatured ? "1px solid rgba(96,165,250,0.3)" : "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          {isFeatured && (
            <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-yellow-400/10 border border-yellow-400/25 text-yellow-300 font-semibold w-fit">
              ⭐ Featured Project
            </span>
          )}
          <h3 className="text-base font-semibold text-white group-hover:text-blue-300 transition-colors duration-300 leading-snug">
            {project.title}
          </h3>
        </div>
        {project.live && (
          <motion.a href={project.live} target="_blank" rel="noreferrer" aria-label="Live demo"
            whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="text-white/30 hover:text-white transition-colors shrink-0 mt-1">
            <ExternalLink size={15} />
          </motion.a>
        )}
      </div>

      <p className="relative z-10 text-sm text-white/55 leading-relaxed flex-1">{project.description}</p>

      <div className="relative z-10 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <motion.span key={tag}
            whileHover={{ scale: 1.07 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className={"text-xs px-2.5 py-1 rounded-full border cursor-default " + (tagColors[tag] || defaultTag)}>
            {tag}
          </motion.span>
        ))}
      </div>

      {project.github && (
        <motion.a href={project.github} target="_blank" rel="noreferrer"
          whileHover={{ backgroundColor: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.2)" }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-white/8 text-xs text-white/45 hover:text-white transition-colors mt-1">
          <GithubIcon size={13} />
          View Code on GitHub
        </motion.a>
      )}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14"
      >
        <p className="section-label">Work</p>
        <h2 className="text-4xl font-bold">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <div className="glow-divider mt-4" />
      </motion.div>
      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

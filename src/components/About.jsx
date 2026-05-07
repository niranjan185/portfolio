import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const stats = [
  { value: "9.35", label: "CGPA", color: "from-violet-400 to-blue-400" },
  { value: "3+", label: "Projects Built", color: "from-blue-400 to-cyan-400" },
  { value: "5+", label: "Technologies", color: "from-cyan-400 to-teal-400" },
  {
    value: "1st",
    label: "CCL Coding Contest",
    color: "from-yellow-400 to-orange-400",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid md:grid-cols-2 gap-16 items-center"
      >
        {/* Text */}
        <div>
          <p className="section-label text-left mb-3">About Me</p>
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            Passionate about building
            <br />
            <span className="gradient-text">complete web applications.</span>
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">
            {personalInfo.bio}
          </p>

          <div className="flex flex-col gap-3 text-sm text-white/50">
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center gap-2"
            >
              <MapPin size={14} className="text-blue-400 shrink-0" />
              {personalInfo.location}
            </motion.div>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={14} className="text-blue-400 shrink-0" />
              {personalInfo.email}
            </motion.a>
            <motion.a
              href={`tel:${personalInfo.phone}`}
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone size={14} className="text-blue-400 shrink-0" />
              {personalInfo.phone}
            </motion.a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{
                scale: 1.05,
                transition: { type: "spring", stiffness: 300 },
              }}
              className="glass-card p-6 cursor-default relative overflow-hidden group"
            >
              {/* Hover gradient fill */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
              <p
                className={`text-3xl font-bold mb-1 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
              >
                {stat.value}
              </p>
              <p className="text-sm text-white/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

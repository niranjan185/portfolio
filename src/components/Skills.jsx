import { motion } from "framer-motion";
import { skills } from "../data/portfolio";

// Real SVG tech icons as inline components
const TechIcon = ({ name }) => {
  const icons = {
    "React.js": (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <circle cx="12" cy="12" r="2.5" fill="#61DAFB" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#61DAFB"
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#61DAFB"
          strokeWidth="1.2"
          fill="none"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#61DAFB"
          strokeWidth="1.2"
          fill="none"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
    HTML5: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4z" fill="#E34F26" />
        <path d="M12 20.5l5.3-1.5 1.3-14.5H12v16z" fill="#EF652A" />
        <path
          d="M12 13h-3l-.2-2.5H12V8H8.5L8 5h4V2.5H5.5L7 19l5 1.5V13z"
          fill="white"
        />
        <path d="M12 13v2.5l3.3-1 .3-3H12V13z" fill="#EBEBEB" />
      </svg>
    ),
    CSS3: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4z" fill="#1572B6" />
        <path d="M12 20.5l5.3-1.5 1.3-14.5H12v16z" fill="#33A9DC" />
        <path
          d="M12 13.5H9.2l-.2-2H12V9H7l.5 5.5H12v-1zm0 4l-3.3-1-.2-2.5H6.8l.4 4.5L12 20v-2.5z"
          fill="white"
        />
        <path
          d="M12 13.5v1H14.8l-.3 2.5-2.5.7V20l4.5-1.3.3-5.2H12z"
          fill="#EBEBEB"
        />
      </svg>
    ),
    JavaScript: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <rect width="24" height="24" rx="2" fill="#F7DF1E" />
        <path
          d="M7 17.5c.4.7 1 1.2 2 1.2 1.1 0 1.7-.5 1.7-1.3 0-.9-.7-1.2-1.8-1.7l-.6-.3C6.8 14.8 6 14 6 12.5c0-1.4 1-2.4 2.7-2.4 1.2 0 2 .4 2.6 1.4l-1.4.9c-.3-.5-.6-.7-1.2-.7-.6 0-.9.3-.9.7 0 .5.3.7 1.3 1.1l.6.3c1.6.7 2.4 1.5 2.4 3 0 1.7-1.3 2.6-3.1 2.6-1.7 0-2.8-.8-3.3-1.9l1.3-.9zm7.5.2c.5.8 1.1 1.4 2.2 1.4 1 0 1.6-.5 1.6-1.1 0-.8-.6-1.1-1.7-1.5l-.6-.3c-1.6-.7-2.7-1.5-2.7-3.2 0-1.6 1.2-2.8 3-2.8 1.3 0 2.2.5 2.9 1.7l-1.5.9c-.3-.6-.7-.9-1.4-.9-.6 0-1 .3-1 .9 0 .6.4.9 1.3 1.3l.6.3c1.9.8 2.9 1.6 2.9 3.3 0 1.9-1.5 2.9-3.4 2.9-1.9 0-3.1-.9-3.7-2.1l1.5-.8z"
          fill="#323330"
        />
      </svg>
    ),
    Bootstrap: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <rect width="24" height="24" rx="4" fill="#7952B3" />
        <path
          d="M6.5 5h5.8c2.8 0 4.7 1.4 4.7 3.7 0 1.5-.8 2.7-2.1 3.2 1.7.4 2.8 1.7 2.8 3.4 0 2.5-2 4-5.1 4H6.5V5zm2.8 5.8h2.7c1.4 0 2.2-.6 2.2-1.7 0-1-.8-1.6-2.1-1.6H9.3v3.3zm0 5.7h3c1.5 0 2.4-.7 2.4-1.9 0-1.1-.9-1.8-2.4-1.8H9.3v3.7z"
          fill="white"
        />
      </svg>
    ),
    "Node.js": (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="#339933" />
        <path d="M12 4.5L5 8.5v7l7 3.9 7-3.9v-7L12 4.5z" fill="#333" />
        <path
          d="M12 7c-.6 0-1 .4-1 1v4c0 .3.2.6.5.8l3 1.7.5-.9-2.5-1.4V8c0-.6-.4-1-1-1z"
          fill="#339933"
        />
      </svg>
    ),
    "Spring Boot": (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <circle cx="12" cy="12" r="10" fill="#6DB33F" />
        <path
          d="M8 12.5c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z"
          fill="white"
        />
        <path
          d="M12 10c-1.4 0-2.5 1.1-2.5 2.5S10.6 15 12 15s2.5-1.1 2.5-2.5S13.4 10 12 10z"
          fill="#6DB33F"
        />
        <circle cx="17" cy="7" r="1.5" fill="white" />
      </svg>
    ),
    PHP: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <ellipse cx="12" cy="12" rx="11" ry="6" fill="#777BB4" />
        <path
          d="M7 10h2l.5 2H11l.5-2H13l-1 4h-1.5l-.3-1.5H9l-.3 1.5H7l1-4zm7 0h2.5c1 0 1.5.5 1.5 1.3 0 1.2-.8 1.7-2 1.7H15l-.2 1H13.5l1-4zm1.5 1.5c.5 0 .8-.2.8-.6 0-.3-.2-.4-.5-.4H15l-.2 1h.7z"
          fill="white"
        />
      </svg>
    ),
    "REST APIs": (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
        <rect
          x="2"
          y="8"
          width="8"
          height="8"
          rx="2"
          stroke="#60A5FA"
          strokeWidth="1.5"
        />
        <rect
          x="14"
          y="8"
          width="8"
          height="8"
          rx="2"
          stroke="#A78BFA"
          strokeWidth="1.5"
        />
        <path
          d="M10 12h4"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 10l2 2-2 2"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    "JWT Auth": (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
        <rect
          x="3"
          y="11"
          width="18"
          height="11"
          rx="2"
          stroke="#F59E0B"
          strokeWidth="1.5"
        />
        <path
          d="M7 11V7a5 5 0 0110 0v4"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="16" r="1.5" fill="#F59E0B" />
      </svg>
    ),
    MySQL: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path
          d="M12 3C7 3 3 5.2 3 8s4 5 9 5 9-2.2 9-5-4-5-9-5z"
          fill="#00758F"
        />
        <path
          d="M3 8v4c0 2.8 4 5 9 5s9-2.2 9-5V8"
          fill="none"
          stroke="#00758F"
          strokeWidth="1.5"
        />
        <path
          d="M3 12v4c0 2.8 4 5 9 5s9-2.2 9-5v-4"
          fill="none"
          stroke="#00758F"
          strokeWidth="1.5"
        />
        <ellipse cx="12" cy="8" rx="9" ry="3" fill="#F29111" />
      </svg>
    ),
    "MS SQL": (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#CC2927" />
        <path
          d="M7 8h4c1.7 0 2.5.8 2.5 2s-.8 2-2.5 2H8.5v3H7V8zm1.5 2.8H11c.7 0 1-.3 1-.8s-.3-.8-1-.8H8.5v1.6zm5.5-2.8h1.5l1.5 5.5L18.5 8H20l-2 7h-1.5l-2-7z"
          fill="white"
        />
      </svg>
    ),
    MongoDB: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path
          d="M12 2C9 6 7 9 7 13c0 2.8 2.2 5 5 5s5-2.2 5-5c0-4-2-7-5-11z"
          fill="#47A248"
        />
        <path
          d="M12 18v4"
          stroke="#47A248"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 7c-.5 2-1 4-1 6 0 1.1.4 2 1 2.7"
          stroke="#2D6A1F"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    ),
    SQL: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
        <ellipse
          cx="12"
          cy="7"
          rx="8"
          ry="3"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        <path
          d="M4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        <path
          d="M4 12v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
      </svg>
    ),
    Java: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path
          d="M9.5 16.5s-1.5.9 1 1.2c3 .3 4.5.3 7.8-.3 0 0 .9.5 2 1-7.1 3-16.1-.1-10.8-1.9z"
          fill="#EA2D2E"
        />
        <path
          d="M8.5 14s-1.7 1.2 1.8 1.5c4.5.4 8-.2 8-.2s.6.6 1.5.9c-7 2-14.8.2-11.3-2.2z"
          fill="#EA2D2E"
        />
        <path
          d="M14 9.5c2 2.3-1.8 4.4-1.8 4.4s4.5-2.3 2.4-5.2c-1.9-2.7-3.4-4 4.6-8.5 0 0-12.6 3.1-5.2 9.3z"
          fill="#EA2D2E"
        />
        <path
          d="M17.5 19s1.1.9-1.2 1.6c-4.4 1.3-18.4 1.7-22.3.1-1.4-.6 1.2-1.4 2-1.6.8-.2 1.3-.2 1.3-.2-1.5-1-9.7 2.1-4.2 3 15.1 2.4 27.5-1.1 24.4-2.9z"
          fill="#EA2D2E"
        />
      </svg>
    ),
    Python: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path
          d="M12 2C9 2 7 3.3 7 5v2h5v1H5.5C3.5 8 2 9.5 2 12s1.5 4 3.5 4H7v-2.5c0-2 1.5-3.5 5-3.5s5 1.5 5 3.5V19c0 1.7-2 3-5 3s-5-1.3-5-3v-1H5v1c0 2.8 3 5 7 5s7-2.2 7-5v-2h-5v-1h6.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H19V7c0-2.8-3-5-7-5z"
          fill="#3776AB"
        />
        <circle cx="9.5" cy="5.5" r="1" fill="#FFD43B" />
        <circle cx="14.5" cy="18.5" r="1" fill="#FFD43B" />
      </svg>
    ),
    Git: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path
          d="M22.2 11.2L12.8 1.8a1.1 1.1 0 00-1.6 0L9.3 3.7l2 2a1.3 1.3 0 011.6 1.7l2 2a1.3 1.3 0 011.7 1.6 1.3 1.3 0 01-1.3 1.3 1.3 1.3 0 01-1.3-1.3c0-.2 0-.4.1-.5l-1.8-1.8v4.8a1.3 1.3 0 01.3 2.5 1.3 1.3 0 01-1.3-1.3 1.3 1.3 0 011-1.3V8.8a1.3 1.3 0 01-.8-1.7L9.5 5.1 1.8 12.8a1.1 1.1 0 000 1.6l9.4 9.4a1.1 1.1 0 001.6 0l9.4-9.4a1.1 1.1 0 000-1.6z"
          fill="#F05032"
        />
      </svg>
    ),
    GitHub: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 text-white"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    "VS Code": (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <path
          d="M17 1.5L8.5 9.5 4 6 1.5 7.5l4.5 4.5-4.5 4.5L4 18l4.5-3.5L17 22.5l5.5-2.5v-16L17 1.5z"
          fill="#007ACC"
        />
        <path d="M17 6.5l-6 5.5 6 5.5V6.5z" fill="white" opacity="0.5" />
      </svg>
    ),
    Eclipse: (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <circle cx="12" cy="12" r="10" fill="#2C2255" />
        <ellipse cx="10" cy="12" rx="6" ry="8" fill="#F7941E" />
        <ellipse cx="12" cy="12" rx="5" ry="8" fill="#2C2255" />
      </svg>
    ),
  };
  return (
    icons[name] || (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke="#60A5FA"
          strokeWidth="1.5"
        />
        <path
          d="M8 12h8M12 8v8"
          stroke="#60A5FA"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    )
  );
};

const colorMap = {
  blue: {
    border: "border-blue-400/20",
    text: "text-blue-400",
    bg: "bg-blue-400/8",
    glow: "rgba(96,165,250,0.12)",
    header: "from-blue-400/30 to-blue-600/5",
  },
  cyan: {
    border: "border-cyan-400/20",
    text: "text-cyan-400",
    bg: "bg-cyan-400/8",
    glow: "rgba(34,211,238,0.12)",
    header: "from-cyan-400/30 to-cyan-600/5",
  },
  purple: {
    border: "border-purple-400/20",
    text: "text-purple-400",
    bg: "bg-purple-400/8",
    glow: "rgba(168,85,247,0.12)",
    header: "from-purple-400/30 to-purple-600/5",
  },
  green: {
    border: "border-green-400/20",
    text: "text-green-400",
    bg: "bg-green-400/8",
    glow: "rgba(74,222,128,0.12)",
    header: "from-green-400/30 to-green-600/5",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14"
      >
        <p className="section-label">Tech Stack</p>
        <h2 className="text-4xl font-bold">
          Skills &amp; <span className="gradient-text">Technologies</span>
        </h2>
        <div className="glow-divider mt-4" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map((group, i) => {
          const c = colorMap[group.color] || colorMap.blue;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -6,
                boxShadow: `0 20px 50px ${c.glow}`,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="glass-card overflow-hidden"
            >
              <div className={`h-[3px] w-full bg-gradient-to-r ${c.header}`} />
              <div className="p-5">
                <h3
                  className={`text-xs font-bold uppercase tracking-widest mb-4 ${c.text}`}
                >
                  {group.category}
                </h3>
                <div className="flex flex-col gap-2">
                  {group.items.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ x: 5 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      }}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border ${c.border} ${c.bg} cursor-default group/skill`}
                    >
                      <span className="shrink-0 flex items-center justify-center w-5 h-5">
                        <TechIcon name={skill.name} />
                      </span>
                      <span className="text-xs font-medium text-white/60 group-hover/skill:text-white transition-colors duration-200">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

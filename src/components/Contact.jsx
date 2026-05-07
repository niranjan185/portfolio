import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Send, CheckCircle } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "./SocialIcons";
import { personalInfo } from "../data/portfolio";

const FORM_ID = "maqvbpyp";

const socials = [
  { Icon: GithubIcon, label: "GitHub", href: personalInfo.github },
  { Icon: LinkedinIcon, label: "LinkedIn", href: personalInfo.linkedin },
  { Icon: LeetCodeIcon, label: "LeetCode", href: personalInfo.leetcode },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const inputClass =
  "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-blue-400/60 focus:bg-white/[0.07] transition-all duration-200";

const errorClass = "text-xs text-red-400 mt-1";

export default function Contact() {
  const [state, handleSubmit] = useForm(FORM_ID);

  return (
    <section id="contact" className="section-padding max-w-6xl mx-auto">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.p variants={item} className="section-label text-center mb-3">
          Contact
        </motion.p>
        <motion.h2
          variants={item}
          className="text-4xl font-bold text-center mb-4"
        >
          Let&apos;s <span className="gradient-text">Work Together</span>
        </motion.h2>
        <motion.p
          variants={item}
          className="text-white/50 max-w-md mx-auto mb-14 text-center"
        >
          Open to full stack roles, internships, and interesting collaborations.
          Drop a message — I reply within 24 hours.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* ── LEFT: Form ── */}
          <motion.div variants={item}>
            {state.succeeded ? (
              /* Success state */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card p-10 flex flex-col items-center justify-center gap-4 text-center min-h-[340px]"
              >
                <div className="w-14 h-14 rounded-full bg-green-500/15 border border-green-400/30 flex items-center justify-center">
                  <CheckCircle size={28} className="text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Message Sent!
                </h3>
                <p className="text-sm text-white/50 max-w-xs">
                  Thanks for reaching out. I&apos;ll get back to you within 24
                  hours.
                </p>
              </motion.div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs text-white/40 mb-1.5 block"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    placeholder="Niranjan Reddy"
                    disabled={state.submitting}
                    className={inputClass}
                  />
                  <ValidationError
                    field="name"
                    prefix="Name"
                    errors={state.errors}
                    className={errorClass}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="text-xs text-white/40 mb-1.5 block"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    disabled={state.submitting}
                    className={inputClass}
                  />
                  <ValidationError
                    field="email"
                    prefix="Email"
                    errors={state.errors}
                    className={errorClass}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="text-xs text-white/40 mb-1.5 block"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about the opportunity or project..."
                    disabled={state.submitting}
                    className={`${inputClass} resize-none`}
                  />
                  <ValidationError
                    field="message"
                    prefix="Message"
                    errors={state.errors}
                    className={errorClass}
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={state.submitting}
                  whileHover={
                    !state.submitting
                      ? {
                          scale: 1.02,
                          boxShadow: "0 10px 36px rgba(96,165,250,0.25)",
                        }
                      : {}
                  }
                  whileTap={!state.submitting ? { scale: 0.97 } : {}}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-white text-sm font-medium transition-all duration-300 ${
                    state.submitting
                      ? "bg-blue-500/50 cursor-wait"
                      : "bg-gradient-to-r from-blue-500 to-purple-600 cursor-pointer"
                  }`}
                >
                  {state.submitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* ── RIGHT: Info ── */}
          <motion.div variants={item} className="flex flex-col gap-5">
            {/* Email card */}
            <div className="glass-card p-6">
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4">
                Direct Email
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 group"
              >
                <span className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                  <Mail size={16} />
                </span>
                <span className="text-sm text-white/60 group-hover:text-white transition-colors break-all">
                  {personalInfo.email}
                </span>
                <ArrowUpRight
                  size={14}
                  className="ml-auto text-white/20 group-hover:text-blue-400 transition-colors shrink-0"
                />
              </a>
            </div>

            {/* Socials card */}
            <div className="glass-card p-6">
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4">
                Find Me On
              </p>
              <div className="flex flex-col gap-3">
                {socials.map(({ Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 350, damping: 20 }}
                    className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors group"
                  >
                    <span className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-white/25 group-hover:bg-white/10 transition-colors text-white/60 group-hover:text-white">
                      <Icon size={16} />
                    </span>
                    {label}
                    <ArrowUpRight
                      size={13}
                      className="ml-auto text-white/20 group-hover:text-white/50 transition-colors"
                    />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card p-4 flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0" />
              <p className="text-sm text-white/60">
                Available for{" "}
                <span className="text-white font-medium">full-time roles</span>{" "}
                and{" "}
                <span className="text-white font-medium">
                  freelance projects
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

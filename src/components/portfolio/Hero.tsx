import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import portrait from "@/assets/portrait.png.asset.json";

const roles = [
  "AI Engineer",
  "Data Scientist",
  "Machine Learning Engineer",
  "Community Leader",
];

function useTyped() {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = roles[idx];
    if (!del && sub === full.length) {
      const t = setTimeout(() => setDel(true), 1600);
      return () => clearTimeout(t);
    }
    if (del && sub === 0) {
      setDel(false);
      setIdx((i) => (i + 1) % roles.length);
      return;
    }
    const t = setTimeout(() => {
      setSub((s) => s + (del ? -1 : 1));
      setText(full.substring(0, sub + (del ? -1 : 1)));
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [sub, idx, del]);

  return text;
}

export function Hero() {
  const typed = useTyped();

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      {/* Animated background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      <div className="pointer-events-none absolute -left-32 top-32 h-96 w-96 rounded-full bg-electric/20 blur-[120px] animate-float" />
      <div
        className="pointer-events-none absolute -right-32 bottom-24 h-[28rem] w-[28rem] rounded-full bg-purple-accent/20 blur-[140px] animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 rounded-full bg-cyan-accent/15 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-14">
        {/* Portrait — above text on mobile (order-1), right on desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative animate-float">
            {/* Glow */}
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-electric via-electric/60 to-purple-accent/70 blur-3xl opacity-70 scale-110" />
            <div className="absolute inset-0 -z-10 rounded-full bg-electric/40 blur-2xl scale-100" />

            {/* Glass frame */}
            <div className="glass relative rounded-full p-2 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.5)]">
              <div className="relative h-64 w-64 overflow-hidden rounded-full ring-1 ring-white/20 sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]">
                <div className="absolute inset-0 bg-gradient-to-br from-electric/30 via-transparent to-purple-accent/30" />
                <img
                  src={portrait.url}
                  alt="Adam Logman — AI Engineer & Data Scientist"
                  className="relative h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            {/* Floating badges */}
            <div className="glass absolute -left-4 top-8 hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs shadow-lg sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available
            </div>
            <div className="glass absolute -right-2 bottom-10 hidden items-center gap-2 rounded-2xl px-3 py-2 text-xs shadow-lg sm:flex">
              <span className="font-display text-base font-bold gradient-text">AI</span>
              <span className="text-muted-foreground">Engineer</span>
            </div>
          </div>
        </motion.div>

        {/* Text */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3.5 py-1.5 text-xs backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
            </span>
            <span className="text-muted-foreground">Available for AI engineering opportunities</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-6 text-lg text-muted-foreground"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Adam <span className="gradient-text">Logman</span> — AI Engineer &amp; Data Scientist
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-5 h-10 text-2xl font-medium sm:text-3xl"
          >
            <span className="text-muted-foreground">I'm an </span>
            <span className="caret font-display text-foreground">{typed}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I design and ship scalable AI systems across{" "}
            <span className="text-foreground">Machine Learning</span>,{" "}
            <span className="text-foreground">Computer Vision</span>,{" "}
            <span className="text-foreground">NLP</span>, and{" "}
            <span className="text-foreground">RAG pipelines</span> — turning data into
            products that solve real-world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-purple-accent px-5 py-3 text-sm font-medium text-white shadow-lg shadow-electric/30 transition-transform hover:scale-[1.03]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm font-medium backdrop-blur transition-colors hover:bg-accent"
            >
              Contact Me
            </Link>
            <div className="ml-2 flex items-center gap-1">
              {[
                { icon: Github, href: "https://github.com/", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card/50 text-muted-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Github, ExternalLink, Award, Sparkles } from "lucide-react";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Footer } from "@/components/portfolio/Footer";
import { Contact } from "@/components/portfolio/Contact";
import { Reveal } from "@/components/portfolio/Section";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Adam Logman — AI Engineer, Data Scientist & Educator" },
      {
        name: "description",
        content:
          "Portfolio of Adam Logman — AI Engineer and Data Scientist building ML, Computer Vision, NLP and RAG systems, and leading Google Developer Groups on Campus, University of Khartoum.",
      },
      { property: "og:title", content: "Adam Logman — AI Engineer & Data Scientist" },
      {
        property: "og:description",
        content:
          "AI Engineer, Data Scientist, educator and community leader. Selected projects, experience, teaching, awards, and more.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const featuredSkills = [
  { label: "Machine Learning", color: "from-electric to-cyan-accent" },
  { label: "Computer Vision", color: "from-purple-accent to-electric" },
  { label: "NLP & LLMs", color: "from-cyan-accent to-purple-accent" },
  { label: "RAG Systems", color: "from-electric to-purple-accent" },
  { label: "Python", color: "from-purple-accent to-cyan-accent" },
  { label: "MLOps", color: "from-cyan-accent to-electric" },
];

const featuredProjects = [
  {
    title: "Air Quality Forecasting",
    desc: "PM2.5 prediction pipeline combining satellite imagery with ground sensors across African cities.",
    tags: ["PyTorch", "MLflow", "GCP"],
    gradient: "from-electric to-cyan-accent",
  },
  {
    title: "Enterprise RAG Assistant",
    desc: "Production retrieval-augmented generation system with evaluation, guardrails, and hybrid search.",
    tags: ["LLMs", "RAG", "LangChain"],
    gradient: "from-purple-accent to-electric",
  },
  {
    title: "Vision-Based Crop Analysis",
    desc: "YOLO-powered detection for smallholder farm health monitoring and yield estimation.",
    tags: ["YOLO", "OpenCV", "Python"],
    gradient: "from-cyan-accent to-purple-accent",
  },
];

const recentAchievements = [
  { title: "Kaggle Expert", note: "Global data science community" },
  { title: "Top 100 Zindi Data Scientist", note: "Africa-wide leaderboard" },
  { title: "Former #1 in Sudan on Zindi", note: "National ranking" },
  { title: "GDG on Campus Lead", note: "University of Khartoum" },
];

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />

        {/* Featured skills */}
        <section className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                    <Sparkles className="h-3 w-3 text-electric" />
                    Core stack
                  </div>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    What I build with.
                  </h2>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                >
                  Learn more about me
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {featuredSkills.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.04}>
                  <div className="glass rounded-full px-4 py-2 text-sm">
                    <span className={`bg-gradient-to-r ${s.color} bg-clip-text text-transparent font-medium`}>
                      {s.label}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Featured projects */}
        <section className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                    Featured Projects
                  </div>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    Selected <span className="gradient-text">work</span>.
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    A glimpse into production systems and research prototypes I've shipped.
                  </p>
                </div>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                >
                  View all projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50 hover:shadow-2xl hover:shadow-electric/10">
                    <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                      <div className="absolute inset-0 grid-bg opacity-40" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                      <div className="absolute bottom-3 right-3 text-6xl font-black text-white/20">
                        0{i + 1}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold">{p.title}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span key={t} className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center gap-2">
                        <a href="#" className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent">
                          <Github className="h-3.5 w-3.5" /> Code
                        </a>
                        <a href="#" className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-transform hover:scale-105">
                          <ExternalLink className="h-3.5 w-3.5" /> Live
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Recent achievements */}
        <section className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                    <Award className="h-3 w-3 text-electric" />
                    Recent Achievements
                  </div>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    Recognition & milestones.
                  </h2>
                </div>
                <Link
                  to="/awards"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                >
                  See all awards
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recentAchievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.05}>
                  <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card/50 p-5 backdrop-blur">
                    <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-electric/20 to-purple-accent/10 blur-2xl" />
                    <Award className="h-5 w-5 text-electric" />
                    <div className="mt-3 font-semibold">{a.title}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{a.note}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-20">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-electric/10 via-purple-accent/10 to-cyan-accent/10 p-10 backdrop-blur sm:p-14">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative max-w-2xl"
                >
                  <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                    Explore the rest of the <span className="gradient-text">portfolio</span>.
                  </h2>
                  <p className="mt-4 text-muted-foreground sm:text-lg">
                    Dive into my story, experience, teaching, community leadership, and every project I've shipped.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-purple-accent px-5 py-3 text-sm font-medium text-white shadow-lg shadow-electric/30 transition-transform hover:scale-[1.03]"
                    >
                      About me <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm font-medium backdrop-blur hover:bg-accent"
                    >
                      All projects
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm font-medium backdrop-blur hover:bg-accent"
                    >
                      Get in touch
                    </Link>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  );
}

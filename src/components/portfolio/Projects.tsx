import { Section, Reveal } from "./Section";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Air Quality Forecasting",
    desc: "PM2.5 prediction pipeline combining satellite imagery with ground sensors.",
    tags: ["PyTorch", "MLflow", "GCP"],
    gradient: "from-electric to-cyan-accent",
  },
  {
    title: "Enterprise RAG Assistant",
    desc: "Production RAG system with evaluation, guardrails, and hybrid retrieval.",
    tags: ["LLMs", "RAG", "LangChain"],
    gradient: "from-purple-accent to-electric",
  },
  {
    title: "Vision-Based Crop Analysis",
    desc: "YOLO-powered detection for smallholder farm health monitoring.",
    tags: ["YOLO", "OpenCV", "Python"],
    gradient: "from-cyan-accent to-purple-accent",
  },
  {
    title: "NLP News Classifier",
    desc: "Multilingual news classification with fine-tuned transformer models.",
    tags: ["NLP", "Transformers", "HuggingFace"],
    gradient: "from-electric to-purple-accent",
  },
  {
    title: "MLOps Deployment Kit",
    desc: "Reusable Docker + K8s templates for shipping ML models to production.",
    tags: ["Docker", "K8s", "CI/CD"],
    gradient: "from-purple-accent to-cyan-accent",
  },
  {
    title: "AI Bootcamp Platform",
    desc: "Learning platform used to train 500+ students in ML fundamentals.",
    tags: ["React", "Python", "Community"],
    gradient: "from-cyan-accent to-electric",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={<>Selected <span className="gradient-text">work</span>.</>}
      description="A sample of production systems, research prototypes, and open-source tools."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.04}>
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
                    <span
                      key={t}
                      className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-transform hover:scale-105"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

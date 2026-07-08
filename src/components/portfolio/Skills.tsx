import { Section, Reveal } from "./Section";
import { Brain, Code, Boxes, Cloud, Database } from "lucide-react";

const groups = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    skills: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "LLMs", "RAG", "Prompt Engineering"],
  },
  {
    icon: Code,
    title: "Programming",
    skills: ["Python", "SQL", "TypeScript", "Bash"],
  },
  {
    icon: Boxes,
    title: "Libraries & Frameworks",
    skills: ["PyTorch", "TensorFlow", "OpenCV", "YOLO", "NLTK", "Pandas", "NumPy", "Scikit-learn", "HuggingFace"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["Docker", "Kubernetes", "Google Cloud", "MLflow", "CI/CD", "GitHub Actions"],
  },
  {
    icon: Database,
    title: "Data",
    skills: ["ETL", "Data Visualization", "Analytics", "BigQuery", "PostgreSQL"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>The <span className="gradient-text">toolkit</span>.</>}
      description="What I use to design, build, and ship AI systems."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.05}>
            <div className="group h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{g.title}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-border bg-background/60 px-2.5 py-1 text-xs text-foreground/80 transition-colors hover:border-electric/50 hover:text-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

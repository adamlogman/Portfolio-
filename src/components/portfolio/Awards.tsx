import { Section, Reveal } from "./Section";
import { Trophy, Medal, Award, Star, GraduationCap, BookOpen } from "lucide-react";

const awards = [
  { icon: Trophy, title: "Top 100 Zindi Data Scientist", desc: "Global ranking among thousands of competitors." },
  { icon: Medal, title: "Former #1 in Sudan (Zindi)", desc: "Held the top national leaderboard position." },
  { icon: Star, title: "Kaggle Expert", desc: "Recognized tier for competition performance." },
  { icon: Award, title: "Competition Medals", desc: "Multiple medals across ML competitions." },
];

const education = [
  { icon: GraduationCap, school: "University of Rwanda", program: "Computer Science", period: "2022 — Present" },
  { icon: BookOpen, school: "University of Khartoum", program: "Mechanical Engineering", period: "2019 — 2022" },
];

export function Awards() {
  return (
    <>
      <Section
        id="awards"
        eyebrow="Awards"
        title={<>Recognition & <span className="gradient-text">achievements</span>.</>}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric transition-transform group-hover:scale-110">
                  <a.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold leading-snug">{a.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <section id="education" className="pb-8">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <h2 className="mb-6 font-display text-2xl font-bold tracking-tight">Education</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.05}>
                <div className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                      <e.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-semibold">{e.school}</h4>
                        <span className="text-xs text-muted-foreground">{e.period}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{e.program}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

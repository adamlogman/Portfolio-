import { Section, Reveal } from "./Section";
import { Users, Presentation, GraduationCap, Handshake, Heart, Calendar } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Students Mentored" },
  { icon: Calendar, value: 40, suffix: "+", label: "Events Organized" },
  { icon: Presentation, value: 25, suffix: "+", label: "Workshops Led" },
  { icon: Handshake, value: 15, suffix: "+", label: "Partnerships" },
];

const highlights = [
  { icon: GraduationCap, title: "AI Bootcamps", text: "Designed and led hands-on ML curricula for university students." },
  { icon: Heart, title: "Mentorship", text: "1:1 mentoring for aspiring data scientists and engineers." },
  { icon: Users, title: "Volunteer Management", text: "Coordinated volunteer teams for large-scale developer events." },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const dur = 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

export function Leadership() {
  return (
    <Section
      id="leadership"
      eyebrow="Leadership"
      title={<>Building <span className="gradient-text">communities</span>.</>}
      description="GDG on Campus Lead — growing the next generation of AI builders."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <div className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
              <s.icon className="h-5 w-5 text-electric" />
              <div className="mt-4 font-display text-4xl font-bold tracking-tight">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.05}>
            <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                <h.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{h.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{h.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

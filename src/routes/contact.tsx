import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Mail, Linkedin, Github, MapPin, Twitter, Youtube, Calendar, Send, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Adam Logman" },
      {
        name: "description",
        content:
          "Get in touch with Adam Logman — email, LinkedIn, GitHub, and a contact form. Book a meeting for AI engineering, mentoring, or speaking.",
      },
      { property: "og:title", content: "Contact — Adam Logman" },
      { property: "og:description", content: "Email, LinkedIn, GitHub, and contact form." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const channels = [
  { icon: Mail, label: "Email", value: "adamlogman@yahoo.com", href: "mailto:adamlogman@yahoo.com" },
  { icon: Linkedin, label: "LinkedIn", value: "/in/adamlogman", href: "https://linkedin.com/" },
  { icon: Github, label: "GitHub", value: "@adamlogman", href: "https://github.com/" },
  { icon: MapPin, label: "Location", value: "Kigali, Rwanda", href: "#" },
];

const socials = [
  { icon: Github, href: "https://github.com/", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/", label: "Twitter / X" },
  { icon: Youtube, href: "https://youtube.com/", label: "YouTube" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setSent(true);
    }, 600);
  };

  return (
    <PageShell
      eyebrow="Contact"
      title={<>Let's <span className="gradient-text">talk</span>.</>}
      description="Open to AI engineering roles, research collaborations, mentoring, and speaking. The fastest ways to reach me are below."
    >
      <Prose>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Channels */}
          <Reveal>
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                        <c.icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                    <div className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-medium">{c.value}</div>
                  </a>
                ))}
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-electric/10 to-purple-accent/10 p-6 backdrop-blur">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Book a meeting</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Schedule a call for collaborations, mentoring, or speaking. Calendar link placeholder — swap with Cal.com or Calendly.
                    </p>
                    <a
                      href="#"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/50 px-3 py-1.5 text-xs font-medium hover:bg-accent"
                    >
                      Schedule <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  Elsewhere
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noreferrer"
                      className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background/50 text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.05}>
            <form
              onSubmit={submit}
              className="relative overflow-hidden rounded-3xl border border-border bg-card/50 p-6 backdrop-blur sm:p-8"
            >
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Send a message</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                I read every note and typically reply within a day.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="text-muted-foreground">Name</span>
                    <input
                      required
                      className="mt-1.5 w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm outline-none focus:border-electric"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="text-muted-foreground">Email</span>
                    <input
                      required
                      type="email"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm outline-none focus:border-electric"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="block text-sm">
                  <span className="text-muted-foreground">Subject</span>
                  <input
                    className="mt-1.5 w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm outline-none focus:border-electric"
                    placeholder="What's this about?"
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-muted-foreground">Message</span>
                  <textarea
                    required
                    rows={5}
                    className="mt-1.5 w-full resize-none rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm outline-none focus:border-electric"
                    placeholder="Tell me a bit about the project or question…"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={pending || sent}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric to-purple-accent px-5 py-3 text-sm font-medium text-white shadow-lg shadow-electric/30 transition-transform hover:scale-[1.02] disabled:opacity-70"
              >
                <Send className="h-4 w-4" />
                {sent ? "Message sent — thank you!" : pending ? "Sending…" : "Send message"}
              </button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Form is a placeholder — wire to your email service or backend when ready.
              </p>
            </form>
          </Reveal>
        </div>
      </Prose>
    </PageShell>
  );
}

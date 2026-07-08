import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <section className="relative overflow-hidden pt-36 pb-16 sm:pt-40 sm:pb-20">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-electric/15 blur-[120px]" />
          <div className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-purple-accent/15 blur-[140px]" />
          <div className="relative mx-auto max-w-6xl px-4">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-foreground">{eyebrow}</span>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                {eyebrow}
              </div>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
              {description && (
                <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {description}
                </p>
              )}
            </motion.div>
          </div>
        </section>
        <div className="pb-24">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-6xl px-4">{children}</div>;
}

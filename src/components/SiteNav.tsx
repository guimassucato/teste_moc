"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { smoothScrollTo } from "@/lib/smooth-scroll";

const navItems = [
  { name: "Equipamentos", href: "#equipamentos" },
  { name: "Soluções", href: "#solucoes" },
  { name: "Vantagens", href: "#vantagens" },
  { name: "Sobre nós", href: "#sobre" },
  { name: "Contato", href: "#contato" },
];

export function SiteNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = navItems.map((n) => n.href.slice(1));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      smoothScrollTo(top);
      window.history.pushState(null, "", href);
    }
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-12 py-4 border-b border-border bg-background/80 backdrop-blur-xl">
      <button
        className="flex items-center gap-2.5 cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <img
          src="/images/moc-logo.png"
          alt="MOC Corporativo"
          className="w-9 h-9 object-contain"
        />
        <span className="font-display font-bold text-xl tracking-tight">
          MOC <span className="text-brand-primary">Corporativo</span>
        </span>
      </button>

      <div className="hidden md:flex items-center gap-1 border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl py-1.5 px-1.5 rounded-full shadow-lg">
        {navItems.map((item) => {
          const id = item.href.slice(1);
          const isActive = active === id;
          return (
            <button
              key={item.name}
              onClick={() => scrollTo(item.href)}
              className={`relative text-sm font-semibold px-5 py-2 rounded-full transition-colors duration-300 outline-none cursor-pointer ${
                isActive ? "text-brand-dark" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="relative z-10">{item.name}</span>
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    layoutId="nav-lamp"
                    className="absolute inset-0 bg-brand-primary rounded-full -z-0"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <span
                      className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-1 rounded-t-full bg-brand-primary"
                      style={{ boxShadow: "0 0 14px 2px var(--color-brand-primary)" }}
                    >
                      <span className="absolute w-12 h-6 rounded-full blur-md -top-2 -left-2 opacity-40 bg-brand-primary" />
                      <span className="absolute w-8 h-6 rounded-full blur-md -top-1 opacity-30 bg-brand-primary" />
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      <button
        onClick={() => scrollTo("#contato")}
        className="btn-glow inline-flex items-center gap-2 bg-brand-primary text-brand-dark px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer"
      >
        Solicitar Orçamento <ArrowRight className="w-4 h-4" />
      </button>
    </nav>
  );
}

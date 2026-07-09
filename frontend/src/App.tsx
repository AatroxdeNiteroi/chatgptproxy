import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { api } from "./api";
import type { BuildResponse } from "./types";
import { ThemeDrawer } from "./components/ThemeDrawer";
import {
  BossLoop,
  Catalyst,
  Hero,
  Loadout,
  Properties,
  Rotation,
  Sources,
  Specs,
  StaggerFix,
} from "./components/Sections";

const SECTIONS = [
  { id: "topo", label: "Topo" },
  { id: "loadout", label: "Loadout" },
  { id: "ficha", label: "Ficha" },
  { id: "stagger", label: "Stagger" },
  { id: "rotacao", label: "Rotação" },
  { id: "boss", label: "Boss" },
  { id: "catalyst", label: "Catalyst" },
  { id: "specs", label: "Specs" },
  { id: "fontes", label: "Fontes" },
];

function CogIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </svg>
  );
}

export default function App() {
  const [data, setData] = useState<BuildResponse | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState("topo");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    api.build().then(setData).catch((e) => setErr(String(e)));
  }, []);

  // scroll-spy
  useEffect(() => {
    if (!data) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [data]);

  if (err) {
    return (
      <div className="wrap" style={{ paddingTop: 120 }}>
        <div className="callout">
          <div className="lbl">Falha ao carregar</div>
          <p>{err}</p>
          <p style={{ color: "var(--dim)" }}>
            O backend Python está rodando? <code>uvicorn app.main:app --reload</code> na pasta <code>backend/</code>.
          </p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="wrap" style={{ display: "grid", placeItems: "center", height: "80vh" }}>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--accent)",
          }}
        >
          Invocando…
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <motion.div className="scroll-progress" style={{ scaleX: progress, width: "100%" }} aria-hidden="true" />

      <nav className="rail" aria-label="Navegação de seções">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            className={active === s.id ? "active" : ""}
            onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
            aria-label={s.label}
            aria-current={active === s.id}
          >
            <span>{s.label}</span>
          </button>
        ))}
      </nav>

      <button className="cog" onClick={() => setDrawer(true)} aria-label="Personalizar aparência">
        <CogIcon /> Personalizar
      </button>

      <ThemeDrawer open={drawer} onClose={() => setDrawer(false)} presets={data.themes} />

      <main className="wrap">
        <Hero data={data} />
      </main>
      <Loadout data={data} />
      <Properties data={data} />
      <StaggerFix data={data} />
      <Rotation data={data} />
      <BossLoop data={data} />
      <Catalyst data={data} />
      <Specs data={data} />
      <Sources data={data} />
    </>
  );
}

import { useEffect, useMemo, useState } from "react";
import { fetchItinerario, FALLBACK } from "./api";
import type { Itinerario, Programa, Periodo, Dia } from "./types";
import { Ridge } from "./Ridge";
import { CalendarIcon, LockIcon, MoonIcon, PeakIcon, PeriodIcon, SnowIcon, SunIcon } from "./icons";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const STATUS_LABEL: Record<string, string> = { confirmado: "Confirmado", sugestao: "Sugestão", "a-definir": "A definir", livre: "Livre" };

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function useTheme(): () => void {
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tere-theme");
      if (saved) document.documentElement.setAttribute("data-theme", saved);
    } catch {
      /* ignore */
    }
  }, []);
  return () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const isDark = cur ? cur === "dark" : window.matchMedia("(prefers-color-scheme:dark)").matches;
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#101512" : "#f4f5f1");
    try {
      localStorage.setItem("tere-theme", next);
    } catch {
      /* ignore */
    }
  };
}

function ProgramCard({ p }: { p: Programa }) {
  const empty = p.status === "a-definir";
  return (
    <div className={"prog" + (empty ? " empty" : "")}>
      <div className="prog-top">
        <span className={"prog-name" + (p.fixado ? " fix" : "")}>
          {p.fixado && (
            <span className="lock" title="Combinado">
              <LockIcon />
            </span>
          )}
          {p.nome}
        </span>
        {p.hora && <span className="prog-hora">{p.hora}</span>}
      </div>
      <div className="prog-tipo">{p.tipo}</div>
      {p.nota && <p className="prog-nota">{p.nota}</p>}
      <span className={"tag " + p.status}>{STATUS_LABEL[p.status] ?? p.status}</span>
    </div>
  );
}

function PeriodCard({ def, programas }: { def: Periodo; programas: Programa[] }) {
  return (
    <div className="period" data-p={def.id}>
      <div className="phead">
        <span className="picon">
          <PeriodIcon id={def.id} />
        </span>
        <span className="ptitle">
          <span className="pl">{def.label}</span>
          <span className="pr">
            {def.faixa} · {def.resumo}
          </span>
        </span>
      </div>
      <div className="plist">
        {programas.map((p, i) => (
          <ProgramCard key={i} p={p} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState<Itinerario>(FALLBACK);
  const [sel, setSel] = useState(0);
  const toggleTheme = useTheme();
  const today = useMemo(todayISO, []);

  useEffect(() => {
    let ok = true;
    fetchItinerario().then((d) => {
      if (!ok) return;
      setData(d);
      let idx = d.dias.findIndex((x) => x.iso === today);
      if (idx < 0) idx = d.dias.findIndex((x) => x.iso >= today);
      setSel(idx < 0 ? 0 : idx);
    });
    return () => {
      ok = false;
    };
  }, [today]);

  const dia: Dia = data.dias[sel] ?? data.dias[0];

  return (
    <>
      <button className="tt" onClick={toggleTheme} aria-label="Alternar tema claro/escuro">
        <span className="moon">
          <MoonIcon />
        </span>
        <span className="sun">
          <SunIcon />
        </span>
      </button>

      <header className="hero">
        <div className="ridge">
          <Ridge />
        </div>
        <div className="wrap hero-inner">
          <div className="eyebrow">
            <span className="dot" />
            Roteiro <span className="reg">· {data.trip.regiao}</span>
          </div>
          <h1>{data.trip.titulo}</h1>
          <div className="sub">{data.trip.subtitulo}</div>
          <div className="trip-meta">
            <span className="chipmeta">
              <CalendarIcon />
              <span>{data.trip.periodo}</span>
            </span>
            <span className="chipmeta">
              <PeakIcon />
              <span>{data.trip.marco}</span>
            </span>
          </div>
          <div className="season">
            <span className="ic">
              <SnowIcon />
            </span>
            <span>{data.trip.nota_estacao}</span>
          </div>
        </div>
      </header>

      <div className="wrap">
        <div className="rail-head">
          <span className="lbl">Escolha o dia</span>
          <span className="count">{data.dias.length} dias</span>
        </div>
        <nav className="rail" aria-label="Dias da viagem">
          {data.dias.map((d, i) => {
            const [dd, mm] = d.data.split("/");
            const cls = ["day", d.folga ? "off" : "", d.iso === today ? "today" : "", i === sel ? "sel" : ""].filter(Boolean).join(" ");
            return (
              <button key={d.key} className={cls} onClick={() => setSel(i)} aria-label={`${d.semana} ${d.data}${d.iso === today ? " (hoje)" : ""}`}>
                <span className="todaydot" />
                <span className="wk">{d.semana.slice(0, 3)}</span>
                <span className="dt">{dd}</span>
                <span className="mo">{MESES[parseInt(mm, 10) - 1]}</span>
              </button>
            );
          })}
        </nav>

        <section aria-live="polite">
          <div className="dayhead fade" key={"h" + sel}>
            <div>
              <h2>{dia.titulo}</h2>
              <div className="dsub">
                {dia.semana} · {dia.data}
              </div>
            </div>
            {dia.folga && <span className="pill-off">Folga</span>}
          </div>
          <div className="periods fade" key={"p" + sel}>
            {data.periodos.map((pd) => (
              <PeriodCard key={pd.id} def={pd} programas={dia.periodos[pd.id] ?? []} />
            ))}
          </div>
        </section>

        <div className="legend">
          <h3>Como ler os programas</h3>
          <div className="legend-grid">
            {data.legenda.map((l) => (
              <div className="leg" data-s={l.id} key={l.id}>
                <span className="sw" />
                <span>
                  <span className="lg-l">{l.label}</span>
                  <br />
                  <span className="lg-d">{l.descricao}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <footer className="foot">
          <p className="fd">“{data.trip.nota_estacao.split("—")[0].trim()}.”</p>
          <p style={{ marginTop: 8 }}>Manhã · tarde · noite — noturnos combinados em destaque, o resto é sugestão editável.</p>
        </footer>
      </div>
    </>
  );
}

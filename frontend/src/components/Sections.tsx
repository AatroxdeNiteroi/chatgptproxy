import { useState } from "react";
import type { BuildResponse } from "../types";
import { useTheme } from "../theme/ThemeContext";
import { Reveal, Segmented } from "./primitives";
import { KnightFigure } from "./KnightFigure";
import { OmnivampCalc, DecimationCalc, StaggerCalc } from "./Calculators";

const html = (s: string) => ({ dangerouslySetInnerHTML: { __html: s } });

/* -------------------------------- Hero -------------------------------- */
export function Hero({ data }: { data: BuildResponse }) {
  const b = data.build;
  const [rot, title] = splitTitle(b.title);
  return (
    <header className="hero" id="topo">
      <Reveal>
        <div className="eyebrow">
          {b.eyebrow.split(" / ").map((part, i) => (
            <span key={i} className={i === 0 ? "" : "muted"}>
              {i === 0 ? part : ` / ${part}`}
            </span>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h1>
          {title}
          <span className="rot">{rot}</span>
        </h1>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="thesis" {...html(boldify(b.thesis))} />
      </Reveal>
      <Reveal delay={0.24}>
        <div className="hero-badges">
          <span className="badge">
            Dano <b>{b.weapon.base_damage}</b>
          </span>
          <span className="badge">
            Attack Speed <b>{b.weapon.attack_speed}</b>
          </span>
          <span className="badge">
            <b>{b.weapon.weapon_class}</b>
          </span>
          <span className="badge">
            Reparo <b>{b.weapon.repair}</b>
          </span>
        </div>
      </Reveal>
    </header>
  );
}

function splitTitle(t: string): [string, string] {
  // "Darkin Deathbringer" -> rot="Deathbringer", title="Darkin"
  const parts = t.split(" ");
  if (parts.length < 2) return [t, ""];
  return [parts.slice(1).join(" "), parts[0]];
}
function boldify(s: string) {
  return s
    .replace(/Attack Speed 1/g, "<b>Attack Speed 1</b>")
    .replace(/arma final/g, "<b>arma final</b>");
}

/* ------------------------------ Loadout ------------------------------ */
export function Loadout({ data }: { data: BuildResponse }) {
  const b = data.build;
  const left = b.loadout.filter((s) => s.side === "left");
  const right = b.loadout.filter((s) => s.side === "right");
  const slot = (s: (typeof b.loadout)[number], i: number) => (
    <Reveal key={s.name} delay={i * 0.06}>
      <div className={`slot ${s.molten ? "molten" : ""}`} tabIndex={0}>
        <div className="slot-tag">{s.tag}</div>
        <h3>{s.name}</h3>
        <p {...html(highlight(s.desc, s.highlight))} />
        <div className="where">{s.where}</div>
      </div>
    </Reveal>
  );
  return (
    <section className="loadout wrap" id="loadout" aria-label="Loadout">
      <div className="col col-l">{left.map(slot)}</div>
      <div className="figure">
        <KnightFigure />
        <div className="fig-caption">Loadout — nível 10 até endgame</div>
      </div>
      <div className="col col-r">{right.map(slot)}</div>
    </section>
  );
}
function highlight(desc: string, key: string) {
  if (!key) return desc;
  return desc.replace(key, `<em>${key}</em>`);
}

/* ---------------------------- Properties ---------------------------- */
export function Properties({ data }: { data: BuildResponse }) {
  const b = data.build;
  const calcFor = (id: string) => {
    if (id === "omnivamp") return <OmnivampCalc table={data.tables.omnivamp} />;
    if (id === "decimation") return <DecimationCalc table={data.tables.decimation} />;
    return <StaggerCalc table={data.tables.stagger} />;
  };
  return (
    <section className="section wrap" id="ficha">
      <div className="sec-head">
        <div className="eyebrow">Leitura da ficha</div>
        <h2>
          O que a Darkin Blade faz<span className="src ok">wiki oficial do mod</span>
        </h2>
        <p className="sub">
          Três propriedades. Cada uma tem uma fórmula exata — e aqui elas são interativas. Mexa nos
          controles e veja os números mudarem ao vivo.
        </p>
      </div>

      <Reveal>
        <div className="statline">
          <div>
            <div className="k">Dano base</div>
            <div className="v">{b.weapon.base_damage}</div>
          </div>
          <div>
            <div className="k">Attack Speed</div>
            <div className="v">
              {b.weapon.attack_speed} <small>{b.weapon.attack_speed_note}</small>
            </div>
          </div>
          <div>
            <div className="k">Classe</div>
            <div className="v" style={{ fontSize: 17, letterSpacing: "0.06em" }}>
              {b.weapon.weapon_class.toUpperCase()}
            </div>
          </div>
          <div>
            <div className="k">Reparo</div>
            <div className="v" style={{ fontSize: 17, letterSpacing: "0.06em" }}>
              {b.weapon.repair.toUpperCase()}
            </div>
          </div>
        </div>
      </Reveal>

      {b.properties.map((p) => (
        <div className="prop" key={p.id}>
          <div>
            <h4>{p.name}</h4>
            <div className="lit">{p.lit}</div>
            <div className="formula" {...html(p.formula_html)} />
            <p className="means" {...html(p.means)} />
            <p className="takeaway" {...html(p.takeaway)} />
          </div>
          <Reveal y={16}>{calcFor(p.interactive)}</Reveal>
        </div>
      ))}
    </section>
  );
}

/* ------------------------ Stagger fix + Enchants ------------------------ */
export function StaggerFix({ data }: { data: BuildResponse }) {
  const b = data.build;
  return (
    <section className="section wrap" id="stagger">
      <div className="sec-head">
        <div className="eyebrow">O erro que custa a build</div>
        <h2>Stagger não é opcional</h2>
      </div>
      <Reveal>
        <div className="callout">
          <div className="lbl">Como funciona de verdade</div>
          {b.stagger_fix.lines.map((l, i) => (
            <p key={i} {...html(l)} />
          ))}
        </div>
      </Reveal>
      <div className="formula" style={{ marginBottom: 34 }} {...html(b.stagger_fix.formula_html)} />
      <p className="takeaway" style={{ maxWidth: "70ch", marginBottom: 34 }} {...html(b.stagger_fix.break_note)} />

      <div className="sec-head" style={{ marginTop: 60, marginBottom: 32 }}>
        <h2 style={{ fontSize: "1.4rem" }}>Prioridade de encantamento</h2>
      </div>
      <div className="ench">
        {b.enchants.map((e, i) => (
          <Reveal key={e.name} delay={i * 0.05}>
            <div className={`ecell ${e.crit ? "crit" : ""}`}>
              <div className="n">{e.n}</div>
              <h4>{e.name}</h4>
              <p {...html(e.desc)} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Rotation ------------------------------ */
export function Rotation({ data }: { data: BuildResponse }) {
  const b = data.build;
  return (
    <section className="section wrap" id="rotacao">
      <div className="sec-head">
        <div className="eyebrow">A rotação</div>
        <h2>Por que arma lenta é o ponto</h2>
        <p className="sub" {...html(b.rotation_intro)} />
      </div>
      <Reveal>
        <div className="callout good" style={{ marginBottom: 44 }}>
          <div className="lbl">{b.rotation_logic.title}</div>
          {b.rotation_logic.lines.map((l, i) => (
            <p key={i} {...html(l)} />
          ))}
        </div>
      </Reveal>
      {b.rotation.map((s, i) => (
        <Reveal key={s.name} delay={i * 0.04}>
          <div className="step">
            <div className="key">{s.key}</div>
            <div>
              <h4>{s.name}</h4>
              <p {...html(s.desc)} />
            </div>
            <div className="meta">
              {s.range !== "buff" && <span className={`tag-range ${s.range}`}>{s.range}</span>}
              {s.cooldown !== "—" && <span className="tag-cd">CD {s.cooldown}</span>}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

/* ------------------------------ Boss loop ------------------------------ */
export function BossLoop({ data }: { data: BuildResponse }) {
  const boss = data.build.boss;
  const [mode, setMode] = useState<"base" | "prominence">("prominence");
  return (
    <section className="section wrap" id="boss">
      <div className="sec-head">
        <div className="eyebrow">O que você não sabia que tinha</div>
        <h2>O Decaying King é farmável</h2>
        <p className="sub" {...html(boss.intro)} />
      </div>

      <div className="hpbar">
        <span className="chip">
          Vida:{" "}
          <b>{mode === "base" ? boss.hp_base : boss.hp_prominence}</b>{" "}
          {mode === "prominence" && <s style={{ color: "var(--faint)" }}>{boss.hp_base}</s>}
        </span>
        <Segmented
          value={mode}
          onChange={setMode}
          options={[
            { label: "Prominence II", value: "prominence" },
            { label: "Mod base", value: "base" },
          ]}
        />
      </div>

      <Reveal>
        <div className="loop">
          {boss.loop.map((n) => (
            <div className={`node ${n.gain ? "gain" : ""}`} key={n.n}>
              <div className="n">{n.n}</div>
              <h4>{n.name}</h4>
              <p {...html(n.desc)} />
            </div>
          ))}
        </div>
      </Reveal>

      <div className="attacks">
        {boss.attacks.map((a) => (
          <div className="atk" key={a.name}>
            <div className="an">{a.name}</div>
            <div className="ad">{mode === "base" ? a.damage : a.damage_prominence}</div>
            <div className="adesc">{a.desc}</div>
          </div>
        ))}
      </div>

      <p className="takeaway" style={{ marginBottom: 18 }} {...html(boss.attacks_note)} />
      <div className="callout">
        <div className="lbl">Nota de balanceamento</div>
        <p {...html(boss.modpack_note)} />
      </div>
    </section>
  );
}

/* ------------------------------ Catalyst ------------------------------ */
export function Catalyst({ data }: { data: BuildResponse }) {
  const c = data.build.catalyst;
  return (
    <section className="section wrap" id="catalyst">
      <Reveal>
        <div className="catalyst">
          <div className="eyebrow">Decisão de recurso</div>
          <h2>{c.title}</h2>
          {c.lines.map((l, i) => (
            <p key={i} {...html(boldCatalyst(l))} />
          ))}
          <div className="spend">
            {c.spend.map((s) => (
              <div key={s.n}>
                <div className="n">{s.n}</div>
                <div className="t">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
function boldCatalyst(s: string) {
  return s
    .replace(/Things/g, "<b>Things</b>")
    .replace(/indestrutível/g, "<b>indestrutível</b>")
    .replace(/Crimson Ingots/g, "<b>Crimson Ingots</b>");
}

/* ------------------------------- Specs ------------------------------- */
export function Specs({ data }: { data: BuildResponse }) {
  const specs = data.build.specs;
  const t = useTheme();
  const presets = data.themes;
  const themeFor = (id: string) => presets.find((p) => p.id === id) ?? presets[0];
  return (
    <section className="section wrap" id="specs">
      <div className="sec-head">
        <div className="eyebrow">Contexto de spec</div>
        <h2>As três faces do Death Knight</h2>
        <p className="sub">
          Esta build é Unholy — mas clique numa spec para vestir o app com o espectro dela. Frost é
          exatamente a spec que a Decaying Devotion abre mão.
        </p>
      </div>
      <div className="specs">
        {specs.map((s, i) => {
          const th = themeFor(s.id);
          const active = t.accent.toLowerCase() === th.accent.toLowerCase();
          return (
            <Reveal key={s.id} delay={i * 0.06}>
              <button
                className={`spec ${active ? "active" : ""}`}
                onClick={() => t.applyPreset({ accent: th.accent, ember: th.ember })}
              >
                <span className="dot" style={{ background: th.accent, boxShadow: `0 0 12px ${th.accent}` }} />
                <div className="srole">{s.role}</div>
                <h4 style={{ color: th.accent }}>{s.name}</h4>
                <p>{s.desc}</p>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------ Sources ------------------------------ */
export function Sources({ data }: { data: BuildResponse }) {
  const s = data.sources;
  const notes = data.build.research_notes;
  return (
    <footer className="footer wrap" id="fontes">
      <h3>Sobre as fontes</h3>
      <p {...html(`<b>Verificado:</b> ${notes.verified}`)} />
      <div className="srclist">
        {s.verified.map((src) => (
          <div className="srcitem" key={src.url}>
            <div className="st">
              <span className="src ok">verificado</span>
              <a href={src.url} target="_blank" rel="noreferrer noopener">
                {src.label}
              </a>
            </div>
            <p style={{ margin: 0, fontSize: 14 }}>{src.covers}</p>
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: 34 }}>Confirmar in-game</h3>
      <p>Valores que nenhuma fonte oficial cravou — leia o tooltip ou o EMI antes de comprometer recursos:</p>
      <ul className="todo">
        {notes.todo.map((td, i) => (
          <li key={i}>{td}</li>
        ))}
      </ul>

      <div className="callout" style={{ marginTop: 30 }}>
        <div className="lbl">Atenção ao config</div>
        <p {...html(s.config_warning)} />
      </div>
    </footer>
  );
}

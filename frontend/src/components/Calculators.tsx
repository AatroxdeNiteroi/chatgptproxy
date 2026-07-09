import { useState } from "react";
import type { DecimationRow, OmnivampRow, StaggerRow } from "../types";
import * as C from "../calc";
import { AnimatedNumber, Slider, Segmented } from "./primitives";
import { LineChart, PostureBar, StepBars } from "./charts";

function Readout({ label, value, decimals = 0, suffix }: { label: string; value: number; decimals?: number; suffix?: string }) {
  return (
    <div className="readout">
      <div className="k">{label}</div>
      <div className="v">
        <AnimatedNumber value={value} decimals={decimals} />
        {suffix ? <small>{suffix}</small> : null}
      </div>
    </div>
  );
}

/* ------------------------------ Omnivamp ------------------------------ */
export function OmnivampCalc({ table }: { table: OmnivampRow[] }) {
  const [x, setX] = useState(5);
  const r = C.omnivamp(x);
  return (
    <div className="calc">
      <div className="calc-head">
        <span className="calc-title">Calculadora · cura por golpe</span>
        {r.is_breakpoint ? <span className="pill on">breakpoint ↑</span> : <span className="pill">sem ganho</span>}
      </div>
      <StepBars
        data={table.map((row) => ({ label: `S${row.damage_enchant_level}`, value: row.normal_heal, highlight: row.is_breakpoint }))}
        active={x}
        max={5}
      />
      <div style={{ margin: "22px 0 18px" }}>
        <Slider label="Nível de Sharpness / Smite (x)" value={x} min={0} max={5} onChange={(v) => setX(Math.round(v))} />
      </div>
      <div className="readout-row">
        <Readout label="Cura · golpe normal" value={r.normal_heal} suffix="HP" />
        <Readout label="Cura · habilidade" value={r.ability_heal} suffix="HP" />
      </div>
    </div>
  );
}

/* --------------------------- Sword Decimation --------------------------- */
export function DecimationCalc({ table }: { table: DecimationRow[] }) {
  const [fall, setFall] = useState(60);
  const r = C.decimation(fall);
  return (
    <div className="calc">
      <div className="calc-head">
        <span className="calc-title">Calculadora · impacto por altura</span>
        <span className="pill on">Calculated Fall · 0 dano de queda</span>
      </div>
      <div className="decim">
        <LineChart points={table.map((row) => ({ x: row.fall_distance, y: row.damage }))} markerX={fall} yKey="dmg" />
        <div className="decim-blast" aria-hidden="true">
          <div className="blast-ring" style={{ width: `${(r.radius / 13.5) * 100}%`, height: `${(r.radius / 13.5) * 100}%` }} />
          <div className="blast-core" />
        </div>
      </div>
      <div style={{ margin: "22px 0 18px" }}>
        <Slider label="Distância da queda (x)" value={fall} min={0} max={60} onChange={(v) => setFall(Math.round(v))} suffix="blocos" />
      </div>
      <div className="readout-row three">
        <Readout label="Dano" value={r.damage} decimals={1} />
        <Readout label="Raio" value={r.radius} decimals={2} suffix="blocos" />
        <Readout label="Knockup" value={r.knockup} decimals={2} />
      </div>
    </div>
  );
}

/* ------------------------------ Stagger ------------------------------ */
export function StaggerCalc({ table }: { table: StaggerRow[] }) {
  const [level, setLevel] = useState(5);
  const [ultra, setUltra] = useState<"on" | "off">("on");
  const postureMax = 100;
  const r = C.stagger(level, ultra === "on", postureMax);
  void table;
  return (
    <div className="calc">
      <div className="calc-head">
        <span className="calc-title">Calculadora · Posture Break</span>
        <Segmented
          value={ultra}
          onChange={setUltra}
          options={[
            { label: "Ultra Heavy ×2", value: "on" },
            { label: "Arma comum", value: "off" },
          ]}
        />
      </div>
      <PostureBar perHit={r.perHit} postureMax={postureMax} hits={r.hitsToBreak} />
      <div style={{ margin: "22px 0 18px" }}>
        <Slider label="Nível de Stagger" value={level} min={0} max={5} onChange={(v) => setLevel(Math.round(v))} />
      </div>
      <div className="readout-row three">
        <Readout label="Posture / golpe" value={r.perHit} />
        <Readout label="Postura máx." value={postureMax} />
        <div className="readout">
          <div className="k">Golpes p/ quebrar</div>
          <div className="v" style={{ color: r.hitsToBreak ? "var(--accent-2)" : "var(--blood)" }}>
            {r.hitsToBreak ?? "∞"}
          </div>
        </div>
      </div>
    </div>
  );
}

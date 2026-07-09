import { AnimatePresence, motion } from "framer-motion";
import { useTheme, type Density, type FontPairing } from "../theme/ThemeContext";
import type { ThemePreset } from "../types";
import { Segmented } from "./primitives";

export function ThemeDrawer({
  open,
  onClose,
  presets,
}: {
  open: boolean;
  onClose: () => void;
  presets: ThemePreset[];
}) {
  const t = useTheme();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            role="dialog"
            aria-label="Personalizar aparência"
          >
            <button className="drawer-close" onClick={onClose} aria-label="Fechar">
              ×
            </button>
            <h3>Personalizar</h3>
            <p className="dsub">Tudo aqui é salvo no seu navegador.</p>

            {/* preset swatches */}
            <div className="dgroup">
              <div className="dlabel">Espectro (preset)</div>
              <div className="swatches">
                {presets.map((p) => (
                  <button
                    key={p.id}
                    className={`swatch ${t.accent.toLowerCase() === p.accent.toLowerCase() ? "sel" : ""}`}
                    style={{ background: `linear-gradient(135deg, ${p.accent}, ${p.accentDark})` }}
                    onClick={() => t.applyPreset({ accent: p.accent, ember: p.ember })}
                    title={p.blurb}
                    aria-label={p.label}
                  >
                    <small>{p.label}</small>
                  </button>
                ))}
              </div>
            </div>

            {/* custom colors */}
            <div className="dgroup">
              <div className="dlabel">Cores personalizadas</div>
              <div className="dgrid2">
                <label>
                  <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 6 }}>Acento</div>
                  <input type="color" value={t.accent} onChange={(e) => t.set("accent", e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 6 }}>Brasa</div>
                  <input type="color" value={t.ember} onChange={(e) => t.set("ember", e.target.value)} />
                </label>
              </div>
            </div>

            {/* sliders */}
            <div className="dgroup">
              <div className="dlabel">Intensidade do brilho de fundo</div>
              <input
                type="range"
                min={0}
                max={0.22}
                step={0.01}
                value={t.glow}
                onChange={(e) => t.set("glow", parseFloat(e.target.value))}
              />
            </div>
            <div className="dgroup">
              <div className="dlabel">Cantos — retos ↔ arredondados ({t.radius}px)</div>
              <input
                type="range"
                min={0}
                max={16}
                step={1}
                value={t.radius}
                onChange={(e) => t.set("radius", parseInt(e.target.value))}
              />
            </div>

            {/* typography */}
            <div className="dgroup">
              <div className="dlabel">Tipografia</div>
              <Segmented<FontPairing>
                value={t.font}
                onChange={(v) => t.set("font", v)}
                options={[
                  { label: "Forjado", value: "forged" },
                  { label: "Manuscrito", value: "manuscript" },
                  { label: "Técnico", value: "technical" },
                ]}
              />
            </div>

            {/* density */}
            <div className="dgroup">
              <div className="dlabel">Densidade</div>
              <Segmented<Density>
                value={t.density}
                onChange={(v) => t.set("density", v)}
                options={[
                  { label: "Confortável", value: "comfortable" },
                  { label: "Compacto", value: "compact" },
                ]}
              />
            </div>

            {/* toggles */}
            <div className="dgroup">
              <div className="dlabel">Movimento</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button className={`btn ${t.motion ? "on" : ""}`} onClick={() => t.set("motion", !t.motion)}>
                  Animações {t.motion ? "on" : "off"}
                </button>
                <button className={`btn ${t.embers ? "on" : ""}`} onClick={() => t.set("embers", !t.embers)}>
                  Brasas {t.embers ? "on" : "off"}
                </button>
              </div>
            </div>

            <button className="btn" style={{ width: "100%" }} onClick={t.reset}>
              Restaurar padrão
            </button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

import { useTheme } from "../theme/ThemeContext";

/**
 * The Death Knight wielding the Darkin Blade. Adapted from the source guide's
 * inline SVG, but the "unholy" greens are now driven by CSS variables so the
 * figure recolors with the active theme, and embers respect the motion setting.
 */
export function KnightFigure() {
  const { embers, motion } = useTheme();
  const showEmbers = embers && motion;
  return (
    <svg viewBox="0 0 300 470" role="img" aria-labelledby="ft fd">
      <title id="ft">Death Knight Unholy empunhando a Darkin Blade</title>
      <desc id="fd">
        Cavaleiro de armadura Plaguebringer com espada de duas mãos coberta de runas, brasas subindo ao fundo.
      </desc>
      <defs>
        <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3c47" />
          <stop offset="55%" stopColor="#282a33" />
          <stop offset="100%" stopColor="#191a21" />
        </linearGradient>
        <linearGradient id="lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a4d5a" />
          <stop offset="100%" stopColor="#22242c" />
        </linearGradient>
        <linearGradient id="darkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8c2b32" />
          <stop offset="35%" stopColor="#5a1c22" />
          <stop offset="70%" stopColor="#2e1013" />
          <stop offset="100%" stopColor="#1a0a0c" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity=".5" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <filter id="soft">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
      </defs>

      <ellipse cx="150" cy="250" rx="118" ry="205" fill="url(#glow)" opacity=".28" />

      {showEmbers && (
        <g fill="var(--ember)" opacity=".9">
          <circle className="ember" cx="60" cy="410" r="1.4" style={{ animationDelay: "0s" }} />
          <circle className="ember" cx="238" cy="392" r="1.1" style={{ animationDelay: "1.3s" }} />
          <circle className="ember" cx="86" cy="430" r="1" style={{ animationDelay: "2.6s" }} />
          <circle className="ember" cx="214" cy="424" r="1.3" style={{ animationDelay: "3.9s" }} />
          <circle className="ember" cx="150" cy="440" r="1" style={{ animationDelay: "1.9s" }} />
        </g>
      )}

      <g className={motion ? "breathe" : undefined}>
        {/* DARKIN BLADE */}
        <g>
          <path d="M52 168 L88 168 L80 380 L70 396 L60 380 Z" fill="#8c2b32" opacity=".22" filter="url(#soft)" />
          <path
            d="M50 164 L90 164 L86 240 L80 246 L84 300 L76 312 L78 356 L70 392 L62 356 L64 312 L56 300 L60 246 L54 240 Z"
            fill="url(#darkin)"
          />
          <path d="M69 176 L71 176 L70 372 Z" fill="#c0353f" opacity=".6" />
          <g fill="#e05561" opacity=".8">
            <rect x="65" y="196" width="10" height="2" />
            <rect x="67" y="208" width="6" height="2" />
            <rect x="64" y="262" width="12" height="2" />
            <rect x="67" y="274" width="6" height="2" />
            <rect x="65" y="330" width="10" height="2" />
          </g>
          <ellipse cx="70" cy="228" rx="7" ry="4.4" fill="#0d0507" stroke="#c0353f" strokeWidth="1" />
          <ellipse cx="70" cy="228" rx="2.6" ry="2.6" fill="#e8697a" />
          <path d="M38 160 L102 160 L98 172 L42 172 Z" fill="url(#lit)" />
          <path d="M38 160 L44 150 L50 160 Z" fill="#2e3039" />
          <path d="M102 160 L96 150 L90 160 Z" fill="#2e3039" />
          <rect x="63" y="122" width="12" height="38" fill="#1d1e25" />
          <g stroke="#3a3c47" strokeWidth="1.1">
            <line x1="63" y1="128" x2="75" y2="126" />
            <line x1="63" y1="136" x2="75" y2="134" />
            <line x1="63" y1="144" x2="75" y2="142" />
            <line x1="63" y1="152" x2="75" y2="150" />
          </g>
          <circle cx="69" cy="118" r="7" fill="url(#lit)" />
          <circle cx="69" cy="118" r="2.6" fill="#c0353f" />
        </g>

        {/* cape */}
        <path d="M104 128 Q78 240 92 356 L150 340 L208 356 Q222 240 196 128 Z" fill="#1a1b22" />
        <path d="M104 128 Q86 236 96 348 L150 336 L204 348 Q214 236 196 128 Z" fill="#141519" />

        {/* legs */}
        <path d="M126 288 L146 288 L144 372 L128 372 Z" fill="url(#plate)" />
        <path d="M154 288 L174 288 L172 372 L156 372 Z" fill="url(#plate)" />
        <path d="M126 322 L146 322 L144 336 L128 336 Z" fill="url(#lit)" />
        <path d="M154 322 L174 322 L172 336 L156 336 Z" fill="url(#lit)" />
        <path d="M124 372 L146 372 L150 390 L120 390 Z" fill="#2b2d36" />
        <path d="M154 372 L176 372 L180 390 L150 390 Z" fill="#2b2d36" />

        {/* torso */}
        <path d="M112 150 L188 150 L182 224 Q150 244 118 224 Z" fill="url(#plate)" />
        <path d="M150 152 L150 236" stroke="#40434f" strokeWidth="1.6" />
        <g fill="#1f2028">
          <path d="M120 232 L180 232 L179 244 L121 244 Z" />
          <path d="M122 248 L178 248 L177 260 L123 260 Z" />
          <path d="M124 264 L176 264 L175 276 L125 276 Z" />
        </g>
        <path d="M122 278 L178 278 L182 296 L118 296 Z" fill="url(#lit)" />

        {/* unholy sigil */}
        <circle cx="150" cy="192" r="15" fill="#0f1409" stroke="var(--accent-dark)" strokeWidth="1.3" />
        <circle cx="150" cy="192" r="6.5" fill="var(--accent)" opacity=".9" />
        <circle cx="150" cy="192" r="12" fill="none" stroke="var(--accent)" strokeWidth=".7" opacity=".55" />
        <path d="M150 178 L150 206 M136 192 L164 192" stroke="var(--accent)" strokeWidth=".8" opacity=".5" />

        {/* pauldrons */}
        <path d="M96 148 Q100 128 122 130 L128 162 Q108 174 96 160 Z" fill="url(#lit)" />
        <path d="M204 148 Q200 128 178 130 L172 162 Q192 174 204 160 Z" fill="url(#lit)" />
        <path d="M100 140 L96 124 L106 134 Z" fill="#3d404c" />
        <path d="M200 140 L204 124 L194 134 Z" fill="#3d404c" />

        {/* arms */}
        <path d="M100 162 L118 164 L112 224 L96 220 Z" fill="url(#plate)" />
        <path d="M200 162 L182 164 L188 224 L204 220 Z" fill="url(#plate)" />
        <path d="M94 218 L114 222 L110 240 L90 234 Z" fill="url(#lit)" />
        <path d="M206 218 L186 222 L190 240 L210 234 Z" fill="url(#lit)" />

        {/* helm */}
        <path d="M126 78 Q150 62 174 78 L178 116 Q150 132 122 116 Z" fill="url(#plate)" />
        <path d="M130 100 L170 100 L170 106 L130 106 Z" fill="#08090b" />
        <ellipse cx="140" cy="103" rx="4.6" ry="2.6" fill="var(--accent-2)" />
        <ellipse cx="160" cy="103" rx="4.6" ry="2.6" fill="var(--accent-2)" />
        <ellipse cx="140" cy="103" rx="8" ry="5" fill="var(--accent)" opacity=".3" filter="url(#soft)" />
        <ellipse cx="160" cy="103" rx="8" ry="5" fill="var(--accent)" opacity=".3" filter="url(#soft)" />
        <path d="M150 64 L154 78 L146 78 Z" fill="#3d404c" />
        <path d="M126 82 Q112 68 116 52 Q124 66 132 76 Z" fill="#2e3039" />
        <path d="M174 82 Q188 68 184 52 Q176 66 168 76 Z" fill="#2e3039" />
        <path d="M132 122 L168 122 L172 138 L128 138 Z" fill="#22242c" />

        {/* unholy jewelry */}
        <path d="M136 128 Q150 146 164 128" fill="none" stroke="#6b5a2e" strokeWidth="1.6" />
        <circle cx="150" cy="143" r="4.4" fill="#0f1409" stroke="var(--accent)" strokeWidth="1.1" />
        <circle cx="150" cy="143" r="1.8" fill="var(--accent-2)" />
      </g>
    </svg>
  );
}

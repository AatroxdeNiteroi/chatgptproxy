const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const PeriodIcon = ({ id }: { id: string }) => {
  if (id === "diurno")
    return (
      <svg viewBox="0 0 24 24" {...S}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8" />
      </svg>
    );
  if (id === "tarde")
    return (
      <svg viewBox="0 0 24 24" {...S}>
        <path d="M17 18a5 5 0 0 0-10 0" />
        <path d="M12 2v3M4.2 10.2l1.8-.8M19.8 10.2l-1.8-.8M2 18h20M6 5.5l1.5 1.8M18 5.5l-1.5 1.8" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      <path d="M17 4.5l.6 1.4L19 6.5l-1.4.6L17 8.5l-.6-1.4L15 6.5l1.4-.6z" />
    </svg>
  );
};

export const LockIcon = () => (
  <svg viewBox="0 0 24 24" {...S} strokeWidth={2}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
  </svg>
);

export const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" {...S}>
    <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
    <path d="M3 9h18M8 2.5v4M16 2.5v4" />
  </svg>
);

export const PeakIcon = () => (
  <svg viewBox="0 0 24 24" {...S}>
    <path d="M3 20l6-10 3.5 5.5L16 9l5 11z" />
  </svg>
);

export const SnowIcon = () => (
  <svg viewBox="0 0 24 24" {...S} strokeWidth={1.7}>
    <path d="M12 2v20M4.2 6.5l15.6 9M19.8 6.5l-15.6 9M12 5l-3 3M12 5l3 3M12 19l-3-3M12 19l3-3" />
  </svg>
);

export const MoonIcon = () => (
  <svg viewBox="0 0 24 24" {...S}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export const SunIcon = () => (
  <svg viewBox="0 0 24 24" {...S}>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
  </svg>
);

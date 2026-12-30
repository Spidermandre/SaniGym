// Tema "Fight Night": l'atmosfera di una serata di sport da combattimento.
// Nero da palazzetto con le luci rosse sul ring, rosso sangue per pulsanti e
// accenti, oro da cintura di campione come secondo colore, bianco puro per i
// numeri. Titoli, etichette e pulsanti in Anton corsivo (inclinato in avanti,
// come i poster dei match), testi in Barlow. Angoli vivi, tagli obliqui,
// ombre nette spostate di lato: niente di morbido.

export const FONT_DISPLAY = '"Anton", "Impact", "Arial Narrow", sans-serif';
export const FONT_BODY = '"Barlow", system-ui, -apple-system, sans-serif';

// Palazzetto al buio: nero, con il faro rosso sopra il ring.
export const BG_TOP = "#1a0a0c";
export const BG = "#0a0a0b";
export const BG_DEEP = "#050506";
export const BG_GRADIENT = `
  radial-gradient(ellipse 120% 50% at 50% -10%, rgba(232,17,45,.28) 0%, rgba(120,0,16,.16) 45%, transparent 75%),
  repeating-linear-gradient(-55deg, rgba(255,255,255,.018) 0 2px, transparent 2px 14px),
  linear-gradient(180deg, ${BG_TOP} 0%, ${BG} 45%, ${BG_DEEP} 100%)`;

// Rosso da ring: colore principale per titoli, valori e pulsanti.
export const ACCENT = "#ff1f3d";
export const SUN = "#ff4a2e";      // rosso-arancio, parte alta del gradiente
export const VIOLET = "#a5001c";   // rosso scuro, parte bassa del gradiente
export const TEAL = "#f5b700";     // oro della cintura, secondo colore (etichette)
export const ACCENT_LIGHT = "#ff6b7f";
export const ACCENT_DEEP = "#6e0010";
// Pulsanti pieni: rosso acceso che scurisce in diagonale.
export const ACCENT_GRAD = `linear-gradient(115deg, ${SUN} 0%, ${ACCENT} 38%, #d80a2a 70%, ${VIOLET} 100%)`;

// Testo: bianco pieno per la lettura, grigi neutri per il resto.
export const T1 = "#ffffff";
export const T2 = "rgba(255,255,255,.86)";
export const T3 = "rgba(236,236,240,.70)";
export const T4 = "rgba(226,226,232,.56)";
// Testo sopra il rosso: bianco.
export const INK = "#ffffff";
// Avvisi (ultimi secondi del recupero, deload): oro, distinto dal rosso.
export const WARN = "#ffc21a";
export const warnTint = (a) => `rgba(255,194,26,${a})`;

// Tinte rosse trasparenti riutilizzate.
export const tint = (a) => `rgba(255,31,61,${a})`;
export const tealTint = (a) => `rgba(245,183,0,${a})`;
// Titoli: ombra piena spostata in diagonale, come una scritta stampata sul poster.
export const GLOW = `3px 3px 0 ${ACCENT_DEEP}, 0 0 20px ${tint(0.35)}`;

// Tagli obliqui (parallelogramma) per pulsanti e targhette.
export const slant = (c = 10) => `polygon(${c}px 0, 100% 0, calc(100% - ${c}px) 100%, 0 100%)`;
// Angolo tagliato in alto a destra per i pannelli.
export const notch = (c = 16) => `polygon(0 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% 100%, 0 100%)`;

// Tutte le sessioni condividono il rosso: le distingue l'icona di tipologia.
export const grad = () => ACCENT_GRAD;
export const color0 = () => ACCENT;

const panelBase = {
  background: "linear-gradient(165deg, rgba(34,34,38,.92) 0%, rgba(16,16,18,.95) 100%)",
  border: "1px solid rgba(255,255,255,.09)",
  borderLeft: `3px solid ${ACCENT}`,
  boxShadow: "0 10px 26px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.05)",
  color: T1,
};

const label = { fontFamily: FONT_DISPLAY, fontWeight: 400, fontStyle: "italic", textTransform: "uppercase", letterSpacing: ".06em" };

export const S = {
  display: { fontFamily: FONT_DISPLAY, fontWeight: 400, fontStyle: "italic" },
  label,
  glass: { ...panelBase, borderRadius: 4 },
  glassSm: {
    ...panelBase,
    background: "rgba(24,24,27,.9)",
    border: "1px solid rgba(255,255,255,.08)",
    borderRadius: 3,
    boxShadow: "none",
  },
  pill: {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "5px 14px",
    ...label, fontSize: 12, letterSpacing: ".06em", lineHeight: 1.2,
    background: tint(0.16), color: T1,
    clipPath: slant(7),
  },
  iconBtn: {
    width: 44, height: 44, borderRadius: 3,
    border: "1px solid rgba(255,255,255,.14)", cursor: "pointer", padding: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "#151517", color: ACCENT,
    boxShadow: `3px 3px 0 ${ACCENT_DEEP}`,
  },
  btnGrad: (g = ACCENT_GRAD, ink = INK) => ({
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
    padding: "14px 26px", borderRadius: 0, border: "none", cursor: "pointer",
    ...label, fontSize: 18, letterSpacing: ".06em", lineHeight: 1.15,
    color: ink, background: g,
    textShadow: "2px 2px 0 rgba(0,0,0,.35)",
    clipPath: slant(14),
    minHeight: 48,
  }),
  btnGhost: {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    padding: "10px 16px", borderRadius: 2,
    border: "1px solid rgba(255,255,255,.22)", cursor: "pointer",
    background: "#141416", color: T1,
    ...label, fontSize: 14, lineHeight: 1.2,
    minHeight: 44,
  },
  overlay: {
    position: "fixed", inset: 0, zIndex: 400,
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "rgba(5,5,6,.92)", padding: 20,
  },
  sectionLabel: {
    ...label, fontSize: 15, letterSpacing: ".1em",
    color: TEAL, marginBottom: 12,
    display: "flex", alignItems: "center", gap: 10,
  },
  h1: { ...label, fontSize: 36, lineHeight: 1.02, letterSpacing: ".02em", marginBottom: 8, color: T1, textShadow: GLOW },
  // In alto lascia spazio alla Dynamic Island / notch (safe area) più un margine.
  page: { padding: "22px 16px 116px", paddingTop: "calc(env(safe-area-inset-top, 0px) + 18px)", overflowY: "auto" },
  // Riquadro icona: tassello nero con bordo rosso e ombra piena di lato.
  iconTile: (size = 44, radius = 4) => ({
    width: size, height: size, borderRadius: Math.min(radius, 6), flexShrink: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "linear-gradient(150deg, #26262a 0%, #111113 100%)",
    border: `1.5px solid ${tint(0.7)}`,
    boxShadow: `3px 3px 0 ${ACCENT_DEEP}`,
    color: ACCENT,
  }),
};

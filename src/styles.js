// Tema "Vice Sunset": notte tropicale sulla costa, cielo indaco e tramonto al neon.
// Gradiente giallo → arancio → rosa → viola per pulsanti e accenti, acqua turchese
// come secondo colore. Titoli, etichette e numeri in Anton (bastone condensato,
// maiuscolo), testi in Barlow. Pannelli scuri semitrasparenti con bordo rosa,
// ombre piene sotto i pulsanti come un adesivo da poster.

export const FONT_DISPLAY = '"Anton", "Impact", "Arial Narrow", sans-serif';
export const FONT_BODY = '"Barlow", system-ui, -apple-system, sans-serif';

// Notte: indaco profondo, più chiaro in alto dove sale il tramonto.
export const BG_TOP = "#1d0f3a";
export const BG = "#0c0920";
export const BG_DEEP = "#07051a";
export const BG_GRADIENT = `
  radial-gradient(ellipse 140% 55% at 50% -8%, rgba(255,120,80,.30) 0%, rgba(255,79,163,.20) 35%, rgba(123,47,247,.10) 60%, transparent 78%),
  linear-gradient(180deg, ${BG_TOP} 0%, ${BG} 55%, ${BG_DEEP} 100%)`;

// Rosa neon: colore principale per titoli, valori ed etichette.
export const ACCENT = "#ff4fa3";
export const SUN = "#ffb648";     // arancio-giallo del sole
export const VIOLET = "#9b4dff";  // viola della sera
export const TEAL = "#2ee6d6";    // acqua turchese, secondo colore
export const ACCENT_LIGHT = "#ff8fc4";
export const ACCENT_DEEP = "#c2187a";
// Tramonto: gradiente obliquo dei pulsanti principali e dei riquadri pieni.
export const ACCENT_GRAD = `linear-gradient(120deg, #ffd25c 0%, ${SUN} 22%, #ff7a52 45%, ${ACCENT} 70%, ${VIOLET} 100%)`;

// Testo: bianco rosato per la lettura.
export const T1 = "#fff3f8";
export const T2 = "rgba(255,236,246,.86)";
export const T3 = "rgba(255,226,240,.72)";
export const T4 = "rgba(255,220,236,.58)";
// Inchiostro scuro sopra il gradiente del tramonto.
export const INK = "#1a0826";
// Avvisi (ultimi secondi del recupero, calo di carico): giallo, distinto dal rosa.
export const WARN = "#ffd23f";
export const warnTint = (a) => `rgba(255,210,63,${a})`;

// Tinte rosa trasparenti riutilizzate.
export const tint = (a) => `rgba(255,79,163,${a})`;
export const tealTint = (a) => `rgba(46,230,214,${a})`;
// Titoli: ombra netta sotto e alone rosa, come un'insegna al neon su un poster.
export const GLOW = `0 2px 0 rgba(26,8,38,.65), 0 0 18px ${tint(0.45)}`;

// Tutte le sessioni condividono il tramonto: le distingue l'icona di tipologia.
export const grad = () => ACCENT_GRAD;
export const color0 = () => ACCENT;

const panelBase = {
  background: "linear-gradient(160deg, rgba(48,22,82,.62) 0%, rgba(18,10,44,.72) 100%)",
  border: `1.5px solid ${tint(0.32)}`,
  boxShadow: `0 10px 28px rgba(5,2,20,.55), inset 0 1px 0 rgba(255,255,255,.06)`,
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  color: T1,
};

const label = { fontFamily: FONT_DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: ".06em" };

export const S = {
  display: { fontFamily: FONT_DISPLAY, fontWeight: 400 },
  label,
  glass: { ...panelBase, borderRadius: 16 },
  glassSm: {
    ...panelBase,
    background: "rgba(30,14,60,.55)",
    border: `1.5px solid ${tint(0.22)}`,
    borderRadius: 12,
    boxShadow: "none",
  },
  pill: {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "5px 11px", borderRadius: 999,
    ...label, fontSize: 12, letterSpacing: ".05em", lineHeight: 1.2,
    background: tint(0.12), border: `1.5px solid ${tint(0.5)}`,
    color: ACCENT_LIGHT,
  },
  iconBtn: {
    width: 44, height: 44, borderRadius: 12,
    border: `1.5px solid ${tint(0.5)}`, cursor: "pointer", padding: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "rgba(26,12,52,.8)", color: ACCENT,
    boxShadow: `0 4px 14px rgba(5,2,20,.5)`,
  },
  btnGrad: (g = ACCENT_GRAD, ink = INK) => ({
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
    padding: "14px 20px", borderRadius: 14, border: "none", cursor: "pointer",
    ...label, fontSize: 18, letterSpacing: ".05em", lineHeight: 1.15,
    color: ink, background: g,
    boxShadow: `0 4px 0 ${ACCENT_DEEP}, 0 10px 26px ${tint(0.35)}`,
    minHeight: 48,
  }),
  btnGhost: {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    padding: "10px 16px", borderRadius: 12,
    border: `1.5px solid ${tint(0.55)}`, cursor: "pointer",
    background: "rgba(26,12,52,.7)", color: ACCENT_LIGHT,
    ...label, fontSize: 14, lineHeight: 1.2,
    minHeight: 44,
  },
  overlay: {
    position: "fixed", inset: 0, zIndex: 400,
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "rgba(7,5,26,.9)", padding: 20,
  },
  sectionLabel: {
    ...label, fontSize: 14, letterSpacing: ".08em",
    color: TEAL, textShadow: `0 0 12px ${tealTint(0.35)}`, marginBottom: 12,
  },
  h1: { ...label, fontSize: 34, lineHeight: 1.05, letterSpacing: ".02em", marginBottom: 8, color: ACCENT, textShadow: GLOW },
  page: { padding: "22px 16px 116px", overflowY: "auto" },
  // Riquadro icona: tessera scura con bordo rosa e riflesso del tramonto.
  iconTile: (size = 44, radius = 12) => ({
    width: size, height: size, borderRadius: radius, flexShrink: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
    background: `linear-gradient(150deg, ${tint(0.22)} 0%, rgba(155,77,255,.16) 100%)`,
    border: `1.5px solid ${tint(0.5)}`,
    boxShadow: `0 6px 18px rgba(5,2,20,.45), inset 0 1px 0 rgba(255,255,255,.08)`,
    color: ACCENT,
  }),
};

import { useState } from "react";
import Home from "./components/Home.jsx";
import Sessions from "./components/Sessions.jsx";
import SessionDetail from "./components/SessionDetail.jsx";
import WorkoutMode from "./components/WorkoutMode.jsx";
import Mobility from "./components/Mobility.jsx";
import Progress from "./components/Progress.jsx";
import Icon from "./components/Icon.jsx";
import useAltChoices from "./hooks/useAltChoices.js";
import usePersistedState from "./hooks/usePersistedState.js";
import { BLOCK } from "./data/programma.js";
import { BG, BG_GRADIENT, T1, ACCENT, ACCENT_GRAD, ACCENT_DEEP, INK, FONT_BODY, FONT_DISPLAY, slant } from "./styles.js";

const NAV = [
  { key: "home", icon: "home", label: "Home" },
  { key: "sessions", icon: "sessions", label: "Sessioni" },
  { key: "progress", icon: "progress", label: "Progressi" },
  { key: "mobility", icon: "mobility", label: "Mobilità" },
];

// Palazzetto al buio, con il faro rosso sopra il ring.
const bg = {
  position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
  background: BG_GRADIENT,
};

// Fascia sotto la barra di stato (Dynamic Island / notch): il contenuto che scorre
// passa sotto un velo nero invece di finire dietro l'isola. Alta 0 dove non c'è safe area.
const statusVeil = {
  position: "fixed", top: 0, left: 0, right: 0, zIndex: 300, pointerEvents: "none",
  height: "env(safe-area-inset-top, 0px)",
  background: `linear-gradient(180deg, ${BG} 0%, ${BG} 70%, rgba(10,10,11,.85) 100%)`,
};

// Barra di navigazione: lastra nera con filo rosso; la voce attiva è un tassello rosso obliquo.
const navBar = {
  position: "fixed", bottom: "max(18px, env(safe-area-inset-bottom))", left: "50%", transform: "translateX(-50%)",
  display: "flex", gap: 4, padding: 6, zIndex: 90,
  background: "rgba(12,12,14,.94)",
  backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,.1)",
  borderTop: `2px solid ${ACCENT}`,
  borderRadius: 4,
  boxShadow: `0 12px 34px rgba(0,0,0,.7), 4px 4px 0 ${ACCENT_DEEP}`,
  maxWidth: "calc(100vw - 24px)",
};

export default function App() {
  const [nav, setNav] = useState("home");
  const [sel, setSel] = useState(null);
  const [workout, setWorkout] = useState(null);
  const alts = useAltChoices();
  // Rev. 6: blocco di 6 settimane, nuova chiave così si riparte dalla calibrazione.
  const [rawWeek, setWeek] = usePersistedState("sanifit.r6.week", 1);
  const week = Math.min(BLOCK.length, Math.max(1, Number(rawWeek) || 1));
  const block = BLOCK.find((b) => b.week === week) || BLOCK[0];
  const goSession = (s) => { setSel(s); setNav("detail"); };
  const goBack = () => { setSel(null); setNav("sessions"); };
  const exitWorkout = () => { setWorkout(null); setSel(null); setNav("home"); };
  const activeNav = nav === "detail" ? "sessions" : nav;

  return (
    <div style={{ minHeight: "100vh", background: BG, position: "relative", fontFamily: FONT_BODY, color: T1 }}>
      <div style={bg} />
      <div style={statusVeil} aria-hidden="true" />
      {workout && <WorkoutMode session={alts.resolveSession(workout)} block={block} onExit={exitWorkout} />}
      {!workout && (
        <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
          {nav === "home" && <Home onSelect={goSession} week={week} setWeek={setWeek} block={block} />}
          {nav === "sessions" && !sel && <Sessions onSelect={goSession} />}
          {nav === "detail" && sel && <SessionDetail session={sel} alts={alts} onBack={goBack} onStart={() => setWorkout(sel)} />}
          {nav === "progress" && <Progress week={week} />}
          {nav === "mobility" && <Mobility />}

          {/* bottom nav */}
          <nav style={navBar} aria-label="Navigazione principale">
            {NAV.map((item) => {
              const active = activeNav === item.key;
              return (
                <button key={item.key}
                  aria-current={active ? "page" : undefined}
                  onClick={() => { setNav(item.key); if (item.key !== "sessions") setSel(null); }}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                    padding: "8px 10px 7px", borderRadius: 0, cursor: "pointer", minHeight: 54, minWidth: 68,
                    border: "none",
                    background: active ? ACCENT_GRAD : "transparent",
                    clipPath: active ? slant(9) : "none",
                    color: active ? INK : "rgba(236,236,240,.68)",
                    fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase",
                  }}>
                  <Icon name={item.icon} size={22} glow={!active} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}

import { useEffect } from "react";
import useTimer from "../hooks/useTimer.js";
import Icon from "./Icon.jsx";
import { S, T4, ACCENT, WARN, FONT_DISPLAY, GLOW, tint, warnTint } from "../styles.js";

export default function RestTimer({ seconds, onDone }) {
  const { time, running, start, reset, done } = useTimer(seconds);
  const r = 40, circ = 2 * Math.PI * r, offset = circ * (1 - time / seconds), hot = time <= 10;
  const color = hot ? WARN : ACCENT;
  // Il recupero parte da solo: in palestra il set finisce quando premi il pulsante.
  useEffect(() => { start(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (done && onDone) onDone(); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ position: "relative", width: 168, height: 168 }}>
        <svg width="168" height="168" viewBox="0 0 104 104" style={{ transform: "rotate(-90deg)" }}>
          <defs>
            <linearGradient id="rest-ring" x1="0" y1="0" x2="104" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ff4a2e" />
              <stop offset=".5" stopColor="#ff1f3d" />
              <stop offset="1" stopColor="#a5001c" />
            </linearGradient>
          </defs>
          <circle cx="52" cy="52" r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="9" strokeDasharray="2 3.24" />
          <circle cx="52" cy="52" r={r} fill="none"
            stroke={hot ? color : "url(#rest-ring)"} strokeWidth="9" strokeLinecap="butt"
            strokeDasharray={circ} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset .25s linear", filter: `drop-shadow(0 0 5px ${hot ? warnTint(0.6) : tint(0.6)})` }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontStyle: "italic", color: hot ? color : "#ffffff", lineHeight: 1, textShadow: hot ? `0 0 8px ${warnTint(0.6)}` : GLOW }}>{time}</span>
          <span style={{ fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 14, color: T4, letterSpacing: ".14em" }}>SEC</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {running
          ? <button onClick={() => reset()} style={S.btnGhost}><Icon name="restart" size={17} /> Ricomincia</button>
          : <button onClick={() => start()} style={S.btnGrad()}><Icon name="play" size={18} glow={false} /> Riavvia</button>}
      </div>
    </div>
  );
}

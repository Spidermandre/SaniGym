import { useState } from "react";
import { PROGRAM_META, BLOCK, SESSIONS, WEEK, SAFETY_RULES } from "../data/programma.js";
import Icon, { iconForSession, iconForDay } from "./Icon.jsx";
import { S, T1, T2, T3, T4, ACCENT, ACCENT_GRAD, ACCENT_DEEP, TEAL, FONT_DISPLAY, slant, tint } from "../styles.js";

// Scritta da poster del match: bianca, corsiva, con l'ombra rossa piena di lato.
const posterText = {
  color: T1, fontStyle: "italic",
  textShadow: `4px 4px 0 ${ACCENT_DEEP}, 0 0 24px ${tint(0.45)}`,
};

export default function Home({ onSelect, week, setWeek, block }) {
  const [rulesOpen, setRulesOpen] = useState(false);
  const maxWeek = BLOCK.length;
  const isDeload = block.volumeFactor < 1;
  const dayMap = ["DOM", "LUN", "MAR", "MER", "GIO", "VEN", "SAB"];
  const todayCode = dayMap[new Date().getDay()];
  const todayEntry = WEEK.find((w) => w.day === todayCode);
  const todaySess = todayEntry?.sid && todayEntry.sid !== "rest" ? SESSIONS.find((s) => s.id === todayEntry.sid) : null;
  const isActiveRest = todayEntry?.sid === "rest";

  return (
    <div style={S.page}>
      <div style={{ marginBottom: 24 }}>
        <p style={{ ...S.label, fontSize: 14, color: TEAL, letterSpacing: ".14em", marginBottom: 4 }}>Il tuo allenamento personale</p>
        <h1 style={{ fontSize: 64, lineHeight: .95, letterSpacing: ".01em", ...posterText, display: "inline-block", paddingRight: 8 }}>{PROGRAM_META.name}</h1>
        <div aria-hidden="true" style={{ display: "flex", gap: 5, marginTop: 8 }}>
          <span style={{ width: 120, height: 6, background: ACCENT_GRAD, clipPath: slant(5) }} />
          <span style={{ width: 26, height: 6, background: TEAL, clipPath: slant(5) }} />
          <span style={{ width: 12, height: 6, background: T1, clipPath: slant(5) }} />
        </div>
        <p style={{ color: T3, fontSize: 14, marginTop: 6 }}>{PROGRAM_META.subtitle}</p>
      </div>

      {/* blocco 6 settimane */}
      <div style={{ ...S.glass, padding: "12px 12px 12px 16px", marginBottom: 22, display: "flex", alignItems: "center", gap: 10,
        ...(isDeload ? { background: tint(0.1), borderColor: tint(0.4) } : {}) }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...S.label, fontSize: 18, letterSpacing: ".04em", color: T1 }}>Settimana {week}/{maxWeek} · {block.label}</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: ACCENT, marginTop: 2 }}>
            RIR multi {block.rirMulti} · iso {block.rirIso}{isDeload ? ` · volume ${Math.round(block.volumeFactor * 100)} %` : ""}
          </div>
          <p style={{ fontSize: 13, color: T3, lineHeight: 1.5, marginTop: 3 }}>{block.note}</p>
        </div>
        <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
          <button aria-label="Settimana precedente" onClick={() => setWeek(Math.max(1, week - 1))} disabled={week <= 1}
            style={{ ...S.iconBtn, opacity: week <= 1 ? .35 : 1 }}><Icon name="chevL" size={20} /></button>
          <button aria-label="Settimana successiva" onClick={() => setWeek(Math.min(maxWeek, week + 1))} disabled={week >= maxWeek}
            style={{ ...S.iconBtn, opacity: week >= maxWeek ? .35 : 1 }}><Icon name="chevR" size={20} /></button>
        </div>
      </div>

      {/* oggi */}
      <p style={S.sectionLabel}>Oggi — {todayCode}</p>
      {todaySess ? (
        <div style={{ ...S.glass, padding: 22, marginBottom: 22, position: "relative", overflow: "hidden", cursor: "pointer", borderColor: tint(0.5),
          borderLeft: `5px solid ${ACCENT}`,
          background: `radial-gradient(ellipse 70% 90% at 100% 0%, ${tint(0.32)} 0%, ${tint(0.1)} 45%, transparent 72%), repeating-linear-gradient(-55deg, rgba(255,255,255,.025) 0 3px, transparent 3px 16px), linear-gradient(160deg, #26262a 0%, #121214 100%)` }}
          onClick={() => onSelect(todaySess)}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ ...S.pill, marginBottom: 11, background: ACCENT_GRAD }}><Icon name={iconForSession(todaySess)} size={13} /> Oggi</div>
              <h2 style={{ fontSize: 40, lineHeight: 1, ...posterText }}>{todaySess.label}</h2>
              <p style={{ color: T2, fontSize: 16, fontWeight: 600, marginTop: 4 }}>{todaySess.subtitle}</p>
            </div>
            <div style={S.iconTile(60, 20)}><Icon name={iconForSession(todaySess)} size={32} /></div>
          </div>
          <div style={{ display: "flex", gap: 7, marginTop: 14, flexWrap: "wrap" }}>
            {[todaySess.tag, `${todaySess.exercises.length} esercizi`].map((t) => <div key={t} style={S.pill}>{t}</div>)}
          </div>
        </div>
      ) : (
        <div style={{ ...S.glass, padding: 22, marginBottom: 22, display: "flex", gap: 16, alignItems: "flex-start" }}>
          <div style={S.iconTile(52, 17)}><Icon name={isActiveRest ? "rest" : "off"} size={28} /></div>
          <div style={{ minWidth: 0 }}>
            <h2 style={{ fontSize: 26, lineHeight: 1.05, marginBottom: 8, ...posterText }}>{isActiveRest ? "Riposo attivo" : "Riposo completo"}</h2>
            <p style={{ color: T3, fontSize: 13, lineHeight: 1.6 }}>
              {isActiveRest
                ? "Esegui la routine di mobilità cervicale + nerve glide. Camminata o bici leggera in zona 2."
                : "Recupero completo. Calore al trapezio destro se senti tensione."}
            </p>
          </div>
        </div>
      )}

      {/* settimana */}
      <p style={S.sectionLabel}>Settimana</p>
      <div style={{ display: "flex", gap: 6, marginBottom: 24, overflowX: "auto", paddingBottom: 4 }}>
        {WEEK.map((w, i) => {
          const s = w.sid && w.sid !== "rest" ? SESSIONS.find((x) => x.id === w.sid) : null;
          const isToday = w.day === todayCode;
          return (
            <div key={i} style={{ ...S.glassSm, flex: "1 0 auto", minWidth: 44, padding: "9px 4px", textAlign: "center",
              background: isToday ? ACCENT_GRAD : "rgba(22,22,25,.9)",
              borderLeft: isToday ? "1px solid transparent" : "1px solid rgba(255,255,255,.08)" }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 13, letterSpacing: ".06em", fontStyle: "italic", color: isToday ? T1 : T4, marginBottom: 5 }}>{w.day}</div>
              <div style={{ height: 22, display: "flex", alignItems: "center", justifyContent: "center", color: isToday ? T1 : s ? ACCENT : T3 }}>
                <Icon name={iconForDay(w.sid)} size={19} glow={!isToday} />
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color: isToday ? T2 : T4, marginTop: 4, lineHeight: 1.3 }}>{s ? s.label : w.sid === "rest" ? "Attivo" : "Riposo"}</div>
            </div>
          );
        })}
      </div>

      {/* tutte le sessioni, nell'ordine della settimana */}
      <p style={S.sectionLabel}>Tutte le sessioni</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11, marginBottom: 20 }}>
        {SESSIONS.map((s) => (
          <div key={s.id} style={{ ...S.glass, padding: 16, cursor: "pointer" }} onClick={() => onSelect(s)}>
            <div style={{ ...S.iconTile(40, 13), marginBottom: 11 }}><Icon name={iconForSession(s)} size={22} /></div>
            <div style={{ ...S.label, fontSize: 24, letterSpacing: ".03em", color: T1, textShadow: `2px 2px 0 ${ACCENT_DEEP}` }}>{s.label}</div>
            <div style={{ color: TEAL, fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", margin: "2px 0 3px" }}>{s.day}</div>
            <div style={{ color: T3, fontSize: 13, lineHeight: 1.35 }}>{s.subtitle}</div>
          </div>
        ))}
      </div>

      {/* regole di sicurezza */}
      <div style={{ ...S.glass, padding: 0, overflow: "hidden" }}>
        <button onClick={() => setRulesOpen((o) => !o)} aria-expanded={rulesOpen} aria-controls="regole-sicurezza"
          style={{ width: "100%", minHeight: 56, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer",
            background: "transparent", border: "none", color: T1, fontFamily: "inherit", textAlign: "left" }}>
          <div style={S.iconTile(36, 12)}><Icon name="shield" size={19} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ ...S.label, fontSize: 18, letterSpacing: ".04em", color: T1 }}>Regole di sicurezza</div>
            <div style={{ fontSize: 12, color: T3 }}>{SAFETY_RULES.length} regole · valgono per ogni seduta</div>
          </div>
          <span style={{ color: ACCENT, transform: rulesOpen ? "rotate(90deg)" : "none", transition: "transform .2s" }}><Icon name="chevR" size={18} /></span>
        </button>
        {rulesOpen && (
          <ol id="regole-sicurezza" style={{ listStyle: "none", padding: "0 16px 14px", margin: 0 }}>
            {SAFETY_RULES.map((r, i) => (
              <li key={i} style={{ display: "flex", gap: 10, padding: "9px 0", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                <span style={{ flexShrink: 0, width: 22, height: 22, borderRadius: 2, background: ACCENT_GRAD,
                  color: T1, fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                <span style={{ fontSize: 12.5, color: T2, lineHeight: 1.55 }}>{r}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

import Icon, { iconForSession } from "./Icon.jsx";
import { S, T1, T2, T3, INK, ACCENT, ACCENT_GRAD, BG_TOP, TEAL, ACCENT_DEEP, FONT_DISPLAY, slant, tint } from "../styles.js";
import { resolveExercise } from "../hooks/useAltChoices.js";

const meta = { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 13, color: T3 };

export default function SessionDetail({ session, alts, onBack, onStart }) {
  const totalSets = session.exercises.reduce((a, e) => a + e.sets, 0);
  return (
    <div style={{ overflowY: "auto", paddingBottom: 110 }}>
      {/* header: faro rosso sul ring, righe oblique e l'icona di tipologia */}
      <div style={{
        background: `radial-gradient(circle at 88% 0%, ${tint(0.45)} 0%, ${tint(0.16)} 30%, transparent 60%), repeating-linear-gradient(-55deg, rgba(255,255,255,.03) 0 3px, transparent 3px 16px), linear-gradient(175deg, #2a0d12 0%, ${BG_TOP} 45%, #0d0d0f 100%)`,
        padding: "52px 20px 30px", paddingTop: "max(52px, calc(env(safe-area-inset-top, 0px) + 16px))", position: "relative",
        clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 22px), 0 100%)",
      }}>
        <div style={{ position: "absolute", right: 18, top: "max(50px, calc(env(safe-area-inset-top, 0px) + 14px))", ...S.iconTile(76, 22) }}>
          <Icon name={iconForSession(session)} size={42} />
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <button style={{ ...S.iconBtn, marginBottom: 18 }} onClick={onBack} aria-label="Indietro"><Icon name="back" size={20} /></button>
          <div style={{ ...S.label, fontSize: 14, color: TEAL, letterSpacing: ".14em", marginBottom: 4 }}>{session.day}</div>
          <h1 style={{ fontSize: 52, lineHeight: .98, marginBottom: 8, color: T1, fontStyle: "italic", textShadow: `4px 4px 0 ${ACCENT_DEEP}, 0 0 22px ${tint(0.5)}` }}>{session.label}</h1>
          <p style={{ color: T2, fontSize: 17, fontWeight: 600, marginBottom: 14, paddingRight: 70 }}>{session.subtitle}</p>
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            {[session.tag, `${session.exercises.length} esercizi`, `${totalSets} serie totali`].map((t) => (
              <div key={t} style={S.pill}>{t}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ padding: "20px 16px 0" }}>
        {session.sessionNote && (
          <div style={{ ...S.glassSm, padding: "12px 14px", marginBottom: 16, display: "flex", gap: 10, alignItems: "flex-start", borderColor: tint(0.22) }}>
            <span style={{ color: ACCENT, marginTop: 1 }}><Icon name="note" size={17} /></span>
            <p style={{ fontSize: 14, color: T2, lineHeight: 1.5 }}>{session.sessionNote}</p>
          </div>
        )}
        <button style={{ ...S.btnGrad(), width: "100%", marginBottom: 18, fontSize: 20, padding: "16px 12px" }} onClick={onStart}>
          <Icon name="play" size={18} glow={false} /> Inizia sessione guidata
        </button>
        {session.exercises.map((raw, i) => {
          const useAlt = alts.isAlt(session.id, i);
          const ex = resolveExercise(raw, useAlt);
          return (
          <div key={i} style={{ ...S.glass, padding: "15px 16px", marginBottom: 10, ...(useAlt ? { borderColor: tint(0.5) } : {}) }}>
            <div style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
              <div style={{ width: 42, height: 38, background: ACCENT_GRAD, clipPath: slant(8), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 21, flexShrink: 0, color: INK }}>{i + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 16, lineHeight: 1.3, marginBottom: 2, color: T1 }}>{ex.name}</div>
                {ex.focus && <div style={{ fontSize: 13, fontWeight: 700, color: TEAL, marginBottom: 7 }}>{ex.focus}</div>}
                {ex.asymmetric && (
                  <div style={{ ...S.pill, marginBottom: 8, fontSize: 11 }}><Icon name="balance" size={13} /> DX ≠ SX · destro {ex.dxSets} serie, sinistro {ex.sets}</div>
                )}
                <div style={{ display: "flex", gap: 11, marginBottom: 7, flexWrap: "wrap" }}>
                  <span style={meta}><Icon name="sets" size={14} />{ex.sets} × {ex.reps}</span>
                  <span style={meta}><Icon name="clock" size={14} />{ex.rest}''</span>
                  {ex.tempo && <span style={meta} title="eccentrica-pausa-concentrica (secondi)"><Icon name="tempo" size={14} />tempo {ex.tempo}</span>}
                  {ex.rir && <span style={meta}>RIR {ex.rir}</span>}
                  {ex.weight && <span style={{ ...meta, fontWeight: 700, color: ACCENT }}><Icon name="dumbbell" size={14} />{ex.weight}</span>}
                </div>
                <p style={{ fontSize: 13.5, color: T3, lineHeight: 1.5 }}>{ex.note}</p>
                {raw.alt && (
                  <button onClick={() => alts.toggleAlt(session.id, i)} style={{ ...S.btnGhost, marginTop: 10, padding: "8px 14px", fontSize: 14,
                    ...(useAlt ? { background: tint(0.2), borderColor: tint(0.7) } : {}) }}>
                    <Icon name={useAlt ? "undo" : "swap"} size={15} /> {useAlt ? "Originale" : "Alternativa"}
                  </button>
                )}
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}

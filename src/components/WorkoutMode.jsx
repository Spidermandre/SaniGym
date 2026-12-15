import { useState } from "react";
import RestTimer from "./RestTimer.jsx";
import Icon from "./Icon.jsx";
import useWeightLog, { fmtDate } from "../hooks/useWeightLog.js";
import useWorkingWeights from "../hooks/useWorkingWeights.js";
import { suggestedMax, stepFor, clampWeight, fmtWeight } from "../lib/weights.js";
import { effectiveRir, fmtRir } from "../lib/program.js";
import { S, T1, T2, T3, T4, ACCENT, ACCENT_GRAD, ACCENT_DEEP, TEAL, BG_GRADIENT, BG_DEEP, FONT_DISPLAY, FONT_BODY, GLOW, tint } from "../styles.js";

// Regolazione fine: mezzo chilo in più o in meno su qualsiasi esercizio.
const FINE_STEP = 0.5;

const stepBtn = {
  width: 60, height: 60, borderRadius: 18, flexShrink: 0,
  border: `1.5px solid ${tint(0.6)}`, cursor: "pointer", padding: 0,
  background: `linear-gradient(160deg, ${tint(0.28)} 0%, rgba(155,77,255,.2) 100%)`,
  boxShadow: `0 4px 0 ${ACCENT_DEEP}, 0 8px 20px rgba(5,2,20,.5)`,
  color: T1, fontSize: 34, fontWeight: 400, lineHeight: 1,
  fontFamily: FONT_DISPLAY, display: "flex", alignItems: "center", justifyContent: "center",
};

const fineBtn = {
  minWidth: 84, height: 44, borderRadius: 12, padding: "0 14px",
  border: `1.5px solid ${tint(0.45)}`, cursor: "pointer",
  background: "rgba(26,12,52,.7)", color: T1,
  fontSize: 18, fontWeight: 400, fontFamily: FONT_DISPLAY, letterSpacing: ".04em",
  display: "flex", alignItems: "center", justifyContent: "center",
};

const labelSm = { fontFamily: FONT_DISPLAY, fontSize: 13, fontWeight: 400, color: TEAL, textTransform: "uppercase", letterSpacing: ".08em", lineHeight: 1.2 };

// Serie totali di un esercizio: per gli asimmetrici il lato con più serie.
const totalOf = (ex) => (ex.asymmetric ? Math.max(ex.sets, ex.dxSets ?? ex.sets) : ex.sets);
const sideTotal = (ex, side) => (side === "dx" ? ex.dxSets ?? ex.sets : ex.sets);

export default function WorkoutMode({ session: rawSession, block, onExit }) {
  // Deload: serie ridotte secondo il volumeFactor della settimana, stessi carichi.
  const vf = block?.volumeFactor ?? 1;
  const isDeload = vf < 1;
  const session = {
    ...rawSession,
    exercises: rawSession.exercises.map((e) => ({
      ...e,
      sets: Math.ceil(e.sets * vf),
      dxSets: e.asymmetric ? Math.ceil((e.dxSets ?? e.sets) * vf) : undefined,
    })),
  };
  const [exIdx, setExIdx] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [setsDone, setSetsDone] = useState({});
  const [phase, setPhase] = useState("exercise");
  const ex = session.exercises[exIdx];
  const exTotal = totalOf(ex);
  const curSets = setsDone[exIdx] || 0;
  const isReviewing = exIdx < furthest;
  const asym = !!ex.asymmetric;

  // Registro storico: snapshot all'avvio (per "Ultima volta"), scrittura a set completato.
  const wlog = useWeightLog();
  const [history] = useState(() => ({ ...wlog.last }));
  // Peso di lavoro: salvato subito a ogni tocco, così non si perde
  // uscendo dalla sessione o ricaricando l'app prima di completare il set.
  const working = useWorkingWeights();
  const baseKey = `${session.id}:${exIdx}:${ex.altUsed ? "alt" : "main"}`;
  // Fino alla prima versione Rev. 6 gli esercizi a braccio singolo salvavano il peso
  // per lato: il valore del sinistro (quello più alto) fa da punto di partenza.
  const legacySx = asym ? `${baseKey}:sx` : null;
  const step = stepFor(ex.weight);
  // "Ultima volta": stesso esercizio; altrimenti lo stesso nome di esercizio
  // registrato in un'altra seduta o in una revisione precedente.
  const last = history[baseKey] || (legacySx && history[legacySx]) || wlog.lastByName(ex.name);
  // Partenza: il peso già in uso, altrimenti l'ultimo registrato,
  // altrimenti il valore più alto consigliato nella scheda.
  const stored = working.get(baseKey) ?? (legacySx ? working.get(legacySx) : null);
  const weightValue = clampWeight(stored ?? last?.weight ?? suggestedMax(ex.weight), ex.weight);
  const bump = (delta) => {
    if (isReviewing) return;
    working.set(baseKey, clampWeight(weightValue + delta, ex.weight));
  };
  const rir = fmtRir(effectiveRir(ex, block));

  const totalSets = session.exercises.reduce((a, e) => a + totalOf(e), 0);
  const doneSets = Object.values(setsDone).reduce((a, b) => a + b, 0);
  const progress = doneSets / totalSets;

  const completeSet = () => {
    if (isReviewing) return;
    const next = curSets + 1;
    setSetsDone((p) => ({ ...p, [exIdx]: next }));
    const base = { sessionId: session.id, exIdx, altUsed: !!ex.altUsed, name: ex.name, week: block?.week ?? null, date: new Date().toISOString() };
    // Un solo set per entrambi i lati: sugli asimmetrici il destro si ferma prima
    // (lo indicano i contatori Destro / Sinistro).
    wlog.save({ ...base, weight: weightValue, sets: next });
    if (next >= exTotal && exIdx === session.exercises.length - 1) setPhase("done");
    else setPhase("rest");
  };
  const afterRest = () => {
    const cur = setsDone[exIdx] || 0;
    let nxt = exIdx;
    if (cur >= totalOf(ex) && exIdx < session.exercises.length - 1) nxt = exIdx + 1;
    setExIdx(nxt); setFurthest(nxt); setPhase("exercise");
  };
  const goPrev = () => { if (exIdx > 0) { setExIdx(exIdx - 1); setPhase("exercise"); } };
  const goNextReview = () => { if (exIdx < furthest) { setExIdx(exIdx + 1); setPhase("exercise"); } };
  const goToCurrent = () => { setExIdx(furthest); setPhase("exercise"); };

  if (phase === "done") return (
    <div style={S.overlay}>
      <div style={{ ...S.glass, padding: 40, maxWidth: 320, width: "90%", textAlign: "center" }}>
        <div style={{ ...S.iconTile(84, 26), margin: "0 auto 18px" }}><Icon name="trophy" size={46} /></div>
        <h2 style={{ fontSize: 34, lineHeight: 1.05, marginBottom: 12, color: ACCENT, textShadow: GLOW }}>Ottimo lavoro!</h2>
        <p style={{ color: T2, marginBottom: 6 }}>{session.label} completata</p>
        <p style={{ color: T3, fontSize: 13, lineHeight: 1.6, marginBottom: 28 }}>
          Esegui ora il protocollo di stretching post-allenamento.<br />
          Applica calore al trapezio destro se senti tensione.
        </p>
        <button style={{ ...S.btnGrad(), width: "100%", fontSize: 20 }} onClick={onExit}>Torna alla home</button>
      </div>
    </div>
  );

  const nextLabel = (setsDone[exIdx] || 0) >= exTotal && exIdx < session.exercises.length - 1
    ? `Prossimo: ${session.exercises[exIdx + 1].name}`
    : `Prossimo set ${(setsDone[exIdx] || 0) + 1}/${exTotal}`;

  const sideCount = (side) => Math.min(curSets, sideTotal(ex, side));
  const statBoxes = asym
    ? [["Rip", ex.reps], ["Destro", `${sideCount("dx")}/${sideTotal(ex, "dx")}`], ["Sinistro", `${sideCount("sx")}/${sideTotal(ex, "sx")}`]]
    : [["Serie", ex.sets], ["Rip", ex.reps], ["Set", `${curSets}/${ex.sets}`]];

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: BG_GRADIENT, display: "flex", flexDirection: "column", fontFamily: FONT_BODY, color: T1 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "20px 18px 8px", paddingTop: "max(20px, env(safe-area-inset-top))", overflowY: "auto" }}>

        {/* header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 }}>
          <button style={S.iconBtn} onClick={onExit} aria-label="Esci"><Icon name="close" size={20} /></button>
          <div style={{ textAlign: "center", minWidth: 0 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 20, color: ACCENT, letterSpacing: ".05em", textTransform: "uppercase", lineHeight: 1.1, textShadow: GLOW }}>{session.label}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: T2 }}>{session.subtitle}</div>
          </div>
          <div style={S.pill}>{exIdx + 1}/{session.exercises.length}</div>
        </div>

        {/* progress bar */}
        <div style={{ background: "rgba(255,255,255,.08)", borderRadius: 99, height: 5, marginBottom: 14, overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 99, background: ACCENT_GRAD, boxShadow: `0 0 10px ${tint(0.5)}`, width: `${progress * 100}%`, transition: "width .6s ease" }} />
        </div>

        {/* nav tra esercizi */}
        <div style={{ display: "flex", gap: 8, marginBottom: 14, alignItems: "center", flexWrap: "wrap" }}>
          <button style={{ ...S.btnGhost, opacity: exIdx === 0 ? .35 : 1, pointerEvents: exIdx === 0 ? "none" : "auto" }} onClick={goPrev}>
            <Icon name="chevL" size={16} /> Precedente
          </button>
          {isReviewing && exIdx < furthest && (
            <button style={S.btnGhost} onClick={goNextReview}>Successivo <Icon name="chevR" size={16} /></button>
          )}
          {isReviewing && <span style={{ ...S.pill, fontSize: 12 }}><Icon name="eye" size={13} /> Revisione</span>}
        </div>

        {/* main card */}
        <div style={{ ...S.glass, padding: 22, flex: 1, display: "flex", flexDirection: "column" }}>
          {phase === "exercise" ? (
            <div style={{ flex: 1 }}>
              {isDeload && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, padding: "8px 12px", borderRadius: 12,
                  background: "rgba(255,210,63,.12)", border: "1.5px solid rgba(255,210,63,.45)", color: "#ffd23f", fontSize: 14, fontWeight: 700 }}>
                  <Icon name="rest" size={15} /> Deload: volume ridotto, stessi carichi
                </div>
              )}
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                <div style={S.pill}>{session.tag}</div>
                {rir && <div data-testid="rir-pill" style={{ ...S.pill, background: tint(0.2), borderColor: tint(0.55) }}>{rir}</div>}
                {asym && <div style={S.pill}><Icon name="balance" size={13} /> DX ≠ SX</div>}
              </div>
              <h2 style={{ fontSize: 28, lineHeight: 1.08, marginBottom: ex.focus ? 6 : 16, color: T1 }}>{ex.name}</h2>
              {ex.focus && <div style={{ fontSize: 15, fontWeight: 600, color: TEAL, marginBottom: 14 }}>{ex.focus}</div>}

              <div style={{ display: "flex", gap: 10, marginBottom: ex.tempo ? 10 : 16 }}>
                {statBoxes.map(([k, v]) => (
                  <div key={k} style={{ ...S.glassSm, flex: 1, textAlign: "center", padding: "11px 6px" }}>
                    <div style={{ ...labelSm, marginBottom: 3 }}>{k}</div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 26, color: T1, lineHeight: 1.1 }}>{v}</div>
                  </div>
                ))}
              </div>
              {ex.tempo && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                  <span style={{ ...S.pill, flexShrink: 0 }} title="eccentrica-pausa-concentrica (secondi)"><Icon name="tempo" size={13} /> tempo {ex.tempo}</span>
                  <span style={{ fontSize: 12, color: T4, lineHeight: 1.3 }}>eccentrica-pausa-concentrica (secondi)</span>
                </div>
              )}

              {ex.weight && (
                <div style={{ marginBottom: 16, padding: "12px 16px", borderRadius: 14, background: `linear-gradient(150deg, ${tint(0.14)}, rgba(155,77,255,.1))`, border: `1.5px solid ${tint(0.35)}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={S.iconTile(38, 12)}><Icon name="weight" size={23} /></div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ ...labelSm, marginBottom: 2 }}>Peso consigliato</div>
                      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: ACCENT, lineHeight: 1.1, marginTop: 2 }}>{ex.weight}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: T3, lineHeight: 1.4, marginTop: 8 }}>Aumenta di {fmtWeight(step)} kg quando arrivi al tetto delle rip in tutte le serie al RIR previsto</div>
                </div>
              )}

              {/* peso usato */}
                <div style={{ marginBottom: 16, marginTop: ex.weight ? -4 : 0 }}>
                  <div style={{ ...labelSm, marginBottom: 8 }}>Peso usato</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <button type="button" aria-label={`Togli ${fmtWeight(step)} kg`} onClick={() => bump(-step)} disabled={isReviewing}
                      style={{ ...stepBtn, opacity: isReviewing ? .35 : 1 }}><Icon name="minus" size={28} glow={false} stroke={3.2} /></button>
                    <div style={{ flex: 1, textAlign: "center", minWidth: 0 }}>
                      <div data-testid="weight-value" style={{ fontFamily: FONT_DISPLAY, fontSize: 52, color: ACCENT, lineHeight: 1, textShadow: GLOW }}>
                        {fmtWeight(weightValue)}<span style={{ fontSize: 20, marginLeft: 5, color: T3, textShadow: "none" }}>kg</span>
                      </div>
                      <div style={{ fontSize: 12, color: T4, marginTop: 2 }}>passo {fmtWeight(step)} kg</div>
                    </div>
                    <button type="button" aria-label={`Aggiungi ${fmtWeight(step)} kg`} onClick={() => bump(step)} disabled={isReviewing}
                      style={{ ...stepBtn, opacity: isReviewing ? .35 : 1 }}><Icon name="plus" size={28} glow={false} stroke={3.2} /></button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 10 }}>
                    <button type="button" aria-label={`Togli ${fmtWeight(FINE_STEP)} kg`} onClick={() => bump(-FINE_STEP)} disabled={isReviewing}
                      style={{ ...fineBtn, opacity: isReviewing ? .35 : 1 }}>−0,5</button>
                    <button type="button" aria-label={`Aggiungi ${fmtWeight(FINE_STEP)} kg`} onClick={() => bump(FINE_STEP)} disabled={isReviewing}
                      style={{ ...fineBtn, opacity: isReviewing ? .35 : 1 }}>+0,5</button>
                  </div>
                  {last && <div style={{ fontSize: 13, color: T4, marginTop: 9, textAlign: "center" }}>Ultima volta: {fmtWeight(last.weight)} kg · {fmtDate(last.date)}</div>}
                </div>

              {/* set progress dots */}
              <div style={{ display: "flex", gap: 5, marginBottom: 16 }}>
                {Array.from({ length: exTotal }).map((_, i) => (
                  <div key={i} style={{ flex: 1, height: 5, borderRadius: 99, background: i < curSets ? ACCENT_GRAD : "rgba(255,255,255,.09)", transition: "background .3s" }} />
                ))}
              </div>

              <div style={{ background: "rgba(26,12,52,.5)", borderRadius: 14, padding: "12px 14px", border: `1.5px solid ${tint(0.2)}` }}>
                <div style={{ ...labelSm, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}><Icon name="note" size={14} /> Nota clinica</div>
                <p style={{ fontSize: 14.5, color: T2, lineHeight: 1.5 }}>{ex.note}</p>
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
              <div style={{ ...labelSm, fontSize: 22, letterSpacing: ".1em", color: ACCENT, textShadow: GLOW }}>Recupero</div>
              <RestTimer seconds={ex.rest} onDone={afterRest} />
              <p style={{ fontSize: 15, fontWeight: 600, color: T3, textAlign: "center" }}>{nextLabel}</p>
              <button style={S.btnGhost} onClick={afterRest}>Salta recupero <Icon name="arrowR" size={16} /></button>
            </div>
          )}
        </div>
      </div>

      {/* footer fisso: azione principale sempre sotto il pollice */}
      {phase === "exercise" && (
        <div style={{ flexShrink: 0, padding: "10px 18px", paddingBottom: "max(14px, env(safe-area-inset-bottom))", background: `linear-gradient(180deg, rgba(7,5,26,0) 0%, ${BG_DEEP} 35%)` }}>
          {isReviewing ? (
            <button style={{ ...S.btnGrad(), width: "100%", fontSize: 18, padding: "16px" }} onClick={goToCurrent}>Torna all'esercizio attuale <Icon name="arrowR" size={20} glow={false} stroke={2.6} /></button>
          ) : (
            <button style={{ ...S.btnGrad(), width: "100%", fontSize: 22, padding: "16px" }} onClick={completeSet}><Icon name="check" size={22} glow={false} stroke={3} /> Set completato</button>
          )}
        </div>
      )}
    </div>
  );
}

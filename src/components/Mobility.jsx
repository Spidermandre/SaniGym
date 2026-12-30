import { useState } from "react";
import { MOBILITY } from "../data/programma.js";
import Icon from "./Icon.jsx";
import { S, T1, T2, T3, T4, INK, ACCENT, ACCENT_GRAD, FONT_DISPLAY, tint } from "../styles.js";

export default function Mobility() {
  const [tab, setTab] = useState("pre");
  const [checked, setChecked] = useState({});
  const toggle = (k) => setChecked((p) => ({ ...p, [k]: !p[k] }));
  const tabs = [
    { key: "pre", icon: "warmup", label: "Pre" },
    { key: "post", icon: "stretch", label: "Post" },
    { key: "rest", icon: "rest", label: "Riposo" },
  ];
  const tips = {
    pre: "Esegui nell'ordine indicato. Movimenti lenti e controllati. Inizia sempre con il calore sul trapezio destro.",
    post: "Mantieni ogni posizione senza rimbalzi. Respira profondamente. Mai oltre la soglia del fastidio.",
    rest: "Solo se assenza totale di sintomi. Il nerve glide va eseguito con la massima delicatezza.",
  };
  const items = MOBILITY[tab];
  const doneCount = items.filter((_, i) => checked[`${tab}-${i}`]).length;
  const tabIcon = tabs.find((t) => t.key === tab).icon;

  return (
    <div style={S.page}>
      <h1 style={S.h1}>Mobilità & Stretching</h1>
      <p style={{ color: T3, fontSize: 15, marginBottom: 20 }}>Protocollo cervicale + plesso brachiale</p>

      <div style={{ display: "flex", gap: 4, padding: 4, borderRadius: 3, background: "rgba(14,14,16,.92)", border: "1px solid rgba(255,255,255,.1)", marginBottom: 18 }}>
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button key={t.key} onClick={() => { setTab(t.key); setChecked({}); }} style={{
              flex: 1, padding: "10px 0", borderRadius: 0, cursor: "pointer", minHeight: 44,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              border: "none",
              background: active ? ACCENT_GRAD : "transparent",
              boxShadow: active ? `0 6px 16px ${tint(0.35)}` : "none",
              color: active ? INK : T3, fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 16, fontWeight: 400, letterSpacing: ".05em", textTransform: "uppercase",
            }}><Icon name={t.icon} size={17} glow={!active} /> {t.label}</button>
          );
        })}
      </div>

      <div style={{ ...S.glass, padding: "13px 16px", marginBottom: 16, borderColor: tint(0.35) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div style={S.iconTile(40, 13)}><Icon name={tabIcon} size={21} /></div>
          <p style={{ fontSize: 14, color: T2, lineHeight: 1.45, flex: 1 }}>{tips[tab]}</p>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 26, color: ACCENT, lineHeight: 1 }}>{doneCount}/{items.length}</div>
            <div style={{ fontSize: 12, color: T4 }}>fatto</div>
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,.08)", height: 6, marginTop: 10, overflow: "hidden" }}>
          <div style={{ height: "100%", background: ACCENT_GRAD, width: `${(doneCount / items.length) * 100}%`, transition: "width .5s ease" }} />
        </div>
      </div>

      {items.map((item, i) => {
        const k = `${tab}-${i}`, done = checked[k];
        return (
          <div key={k} style={{ ...S.glass, padding: "14px 16px", marginBottom: 10, opacity: done ? .55 : 1, transition: "opacity .3s" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <button onClick={() => toggle(k)} aria-label={done ? "Segna da fare" : "Segna fatto"} style={{
                width: 44, height: 44, borderRadius: 3, flexShrink: 0, cursor: "pointer", padding: 0,
                border: `1.5px solid ${done ? ACCENT : tint(0.35)}`,
                background: done ? ACCENT_GRAD : "transparent", color: INK,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {done && <Icon name="check" size={22} glow={false} stroke={2.8} />}
              </button>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6, color: T1, textDecoration: done ? "line-through" : "none" }}>{item.name}</div>
                <div style={{ ...S.pill, marginBottom: 7 }}><Icon name="clock" size={14} /> {item.dur}</div>
                <p style={{ fontSize: 13.5, color: T3, lineHeight: 1.45 }}>{item.tech}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

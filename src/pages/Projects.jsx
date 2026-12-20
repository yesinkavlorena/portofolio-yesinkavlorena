import { useState } from "react";
import { projects } from "../data";

const filters = ["Semua", "Data", "Web", "Mobile"];

function TiltCard({ p }) {
  const [style, setStyle] = useState({});
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({ transform: `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)` });
  };
  return (
    <article className="card project" style={style} onPointerMove={move} onPointerLeave={() => setStyle({})}>
      <span className={"tag " + p.type.toLowerCase()}>{p.type}</span>
      <h3>{p.title}</h3>
      <p>{p.desc}</p>
      <ul className="stack">
        {p.stack.map((s) => <li key={s}>{s}</li>)}
      </ul>
      {p.link && <a className="link" href={p.link} target="_blank" rel="noreferrer">Lihat proyek</a>}
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState("Semua");
  const shown = projects.filter((p) => active === "Semua" || p.type === active);
  return (
    <section className="container section">
      <h2 className="section-title">Proyek</h2>
      <p className="section-sub">Beberapa karya dari tugas kuliah dan eksplorasi pribadi.</p>
      <div className="chips" role="tablist">
        {filters.map((f) => (
          <button key={f} className={"chip" + (active === f ? " on" : "")} onClick={() => setActive(f)}>{f}</button>
        ))}
      </div>
      <div className="grid-3">
        {shown.map((p) => <TiltCard key={p.title} p={p} />)}
      </div>
    </section>
  );
}
import { useState } from "react";
import { projects } from "../data";
import { useLang } from "../i18n";

const filters = ["all", "Data", "Web", "Mobile"];

function TiltCard({ p }) {
  const { t, L } = useLang();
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
      <h3>{L(p.title)}</h3>
      <p>{L(p.desc)}</p>
      <ul className="stack">
        {p.stack.map((s) => <li key={s}>{s}</li>)}
      </ul>
      {p.link && <a className="link" href={p.link} target="_blank" rel="noreferrer">{t("view_project")}</a>}
    </article>
  );
}

export default function Projects() {
  const { t, L } = useLang();
  const [active, setActive] = useState("all");
  const shown = projects.filter((p) => active === "all" || p.type === active);
  return (
    <section className="container section">
      <h2 className="section-title">{t("projects_title")}</h2>
      <p className="section-sub">{t("projects_sub")}</p>
      <div className="chips" role="tablist">
        {filters.map((f) => (
          <button key={f} className={"chip" + (active === f ? " on" : "")} onClick={() => setActive(f)}>
            {f === "all" ? t("all") : f}
          </button>
        ))}
      </div>
      <div className="grid-3">
        {shown.map((p) => <TiltCard key={L(p.title)} p={p} />)}
      </div>
    </section>
  );
}
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { profile, timeline, certs, workshops, featured } from "../data";
import { useLang } from "../i18n";
import TechGroups from "../components/TechGroups";

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  // Mulai ulang ketikan saat bahasa berganti
  useEffect(() => {
    setText("");
    setI(0);
    setDel(false);
  }, [words]);

  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) { setDel(false); setI(i + 1); }
        }
      },
      del ? 35 : 75
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

const focus = [
  [
    { id: "Data Analytics & Data Science", en: "Data Analytics & Data Science" },
    {
      id: "Saya suka melakukan analisis terhadap suatu data, melakukan preprocessing, dan juga membangun model rekomendasi. Saya memiliki beberapa project yang berkaitan dengan Data",
      en: "I enjoy analyzing data, preprocessing it, and building recommendation models. I have several projects related to data.",
    },
    true,
  ],
  [
    { id: "Front-end", en: "Front-end" },
    {
      id: "Beberapa project website saya dibangun dengan tampilan antarmuka yang dibuat semenarik mungkin dan juga responsif untuk pengguna.",
      en: "Several of my website projects are built with interfaces designed to be as appealing as possible and responsive for users.",
    },
    false,
  ],
  [
    { id: "Dari web ke Android", en: "From web to Android" },
    {
      id: "Web Aplikasi Nutrimate saya sedang dalam masa pengembangan untuk Android Native.",
      en: "My NutriMate web app is currently being developed as a native Android app.",
    },
    false,
  ],
];

const credentials = [...certs, ...workshops.map((w) => ({ type: { id: "Workshop", en: "Workshop" }, ...w }))].sort((a, b) => b.year - a.year);

export default function Home() {
  const { t, L } = useLang();
  const role = useTyping(L(profile.roles));
  const [tab, setTab] = useState(0);
  const f = featured[tab];

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.45 }
    );
    document.querySelectorAll(".timeline li").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="container hero">
        <div className="hero-text">
          <img src="/foto.jpg" alt={t("photo_alt")} className="avatar" />
          <p className="pill"><span className="dot" /> {t("pill")}</p>
          <h1>{profile.name}</h1>
          <p className="typing">{role}<span className="caret" /></p>
          <p className="lead">{L(profile.intro)}</p>
          <div className="btn-row">
            <Link to="/projects" className="btn primary">{t("view_projects")}</Link>
            <Link to="/contact" className="btn ghost">{t("contact_me")}</Link>
          </div>
        </div>

        <div className="datacard" aria-hidden="true">
          <p className="dc-title">{t("dc_title")}</p>
          <svg viewBox="0 0 320 170" className="dc-chart">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: "var(--accent)", stopOpacity: 0.35 }} />
                <stop offset="100%" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            {[40, 80, 120].map((y) => <line key={y} x1="0" x2="320" y1={y} y2={y} className="dc-grid" />)}
            <path className="dc-area" d="M0 128 C40 118 60 80 100 88 S160 128 200 66 S280 36 320 26 L320 170 L0 170 Z" fill="url(#area)" />
            <path className="dc-line" pathLength="1" d="M0 128 C40 118 60 80 100 88 S160 128 200 66 S280 36 320 26" />
            <circle className="dc-dot" cx="320" cy="26" r="5" />
          </svg>
          <div className="dc-bars">
            {[38, 62, 48, 80, 56, 92, 70].map((v, i) => <i key={i} style={{ height: v + "%", animationDelay: i * 0.08 + "s" }} />)}
          </div>
          <ol className="dc-steps">
            <li>{t("dc1")}</li><li>{t("dc2")}</li><li>{t("dc3")}</li><li>{t("dc4")}</li>
          </ol>
        </div>
      </section>

      <section className="container techband">
        <p className="tech-label">{t("tech_label")}</p>
        <TechGroups />
      </section>

      <section className="container section">
        <h2 className="section-title">{t("about")}</h2>
        <div className="about">
          <div className="grid-3">
            {focus.map(([title, desc, hl], i) => (
              <article className={"card" + (hl ? " hl" : "")} key={i}>
                <h3>{L(title)}</h3>
                <p>{L(desc)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">{t("featured")}</h2>
        <div className="chips">
          {featured.map((x, i) => (
            <button key={x.id} className={"chip" + (tab === i ? " on" : "")} onClick={() => setTab(i)}>{x.tab}</button>
          ))}
        </div>
        <article className="card feature" key={f.id}>
          <div>
            <h3>{f.title}</h3>
            <p className="where">{L(f.sub)}</p>
            <p>{L(f.desc)}</p>
            <ul className="stack">
              {f.chips.map((c, i) => <li key={i}>{L(c)}</li>)}
            </ul>
            {f.link && <a className="btn primary" href={f.link} target="_blank" rel="noreferrer">{t("view_github")}</a>}
          </div>
          <ol className="steps">
            {f.steps.map(([title, desc], i) => (
              <li key={i}><h4>{L(title)}</h4><p>{L(desc)}</p></li>
            ))}
          </ol>
        </article>
      </section>

      <section className="container section">
        <h2 className="section-title">{t("creds_title")}</h2>
        <p className="section-sub">{t("creds_sub")}</p>
        <div className="creds">
          {credentials.map((c) => (
            <article className="cred" key={c.title}>
              <div className="cred-year"><strong>{c.year}</strong><span>{L(c.type)}</span></div>
              <div className="cred-body">
                <span className="cred-check">✓</span>
                <h3>{c.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">{t("journey")}</h2>
        <ol className="timeline">
          {timeline.map((item, i) => (
            <li key={i}>
              <span className="when">{L(item.when)}</span>
              <h3>{L(item.title)}</h3>
              <p className="where">{L(item.where)}</p>
              <p>{L(item.note)}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
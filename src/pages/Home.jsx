import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { profile, timeline, certs, workshops, featured } from "../data";
import TechGroups from "../components/TechGroups";

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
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
  ["Data Analytics & Data Science", "Bidang yang paling saya minati. Saat tertarik pada sesuatu, saya mendalaminya sampai tuntas.", true],
  ["Front-end yang terus diasah", "Sedang memperdalam React dan antarmuka web, serta Laravel untuk sisi server.", false],
  ["Dari web ke Android", "NutriMate hadir sebagai aplikasi web untuk rekomendasi makanan dan aplikasi Android untuk mengenali makanan lewat kamera.", false],
];

const credentials = [...certs, ...workshops.map((w) => ({ type: "Workshop", ...w }))].sort((a, b) => b.year - a.year);

export default function Home() {
  const role = useTyping(profile.roles);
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
          <img src="/foto.jpg" alt="Foto Yesinka Vlorena Mutiasari" className="avatar" />
          <p className="pill"><span className="dot" /> Mahasiswa tingkat akhir, terbuka untuk peluang di bidang data</p>
          <h1>{profile.name}</h1>
          <p className="typing">{role}<span className="caret" /></p>
          <p className="lead">{profile.intro}</p>
          <div className="btn-row">
            <Link to="/projects" className="btn primary">Lihat proyek</Link>
            <Link to="/contact" className="btn ghost">Hubungi saya</Link>
          </div>
        </div>

        <div className="datacard" aria-hidden="true">
          <p className="dc-title">Dari data ke wawasan</p>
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
            <li>Kumpulkan</li><li>Bersihkan</li><li>Modelkan</li><li>Visualisasikan</li>
          </ol>
        </div>
      </section>

      <section className="container techband">
        <p className="tech-label">Bahasa pemrograman & teknologi keahlian saya</p>
        <TechGroups />
      </section>

      <section className="container section">
        <h2 className="section-title">Tentang saya</h2>
        <div className="about">
          <p>
            Saya mahasiswa Program Studi Informatika di {profile.campus}. Saya menikmati proses mengubah data
            menjadi wawasan dan ide menjadi aplikasi yang bisa dipakai: dari menyiapkan data dengan Python dan
            SQL, merancang database, sampai membangun antarmuka yang nyaman.
          </p>
          <div className="grid-3">
            {focus.map(([t, d, hl]) => (
              <article className={"card" + (hl ? " hl" : "")} key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">Proyek unggulan</h2>
        <div className="chips">
          {featured.map((x, i) => (
            <button key={x.id} className={"chip" + (tab === i ? " on" : "")} onClick={() => setTab(i)}>{x.tab}</button>
          ))}
        </div>
        <article className="card feature" key={f.id}>
          <div>
            <h3>{f.title}</h3>
            <p className="where">{f.sub}</p>
            <p>{f.desc}</p>
            <ul className="stack">
              {f.chips.map((c) => <li key={c}>{c}</li>)}
            </ul>
            {f.link && <a className="btn primary" href={f.link} target="_blank" rel="noreferrer">Lihat di GitHub</a>}
          </div>
          <ol className="steps">
            {f.steps.map(([t, d]) => (
              <li key={t}><h4>{t}</h4><p>{d}</p></li>
            ))}
          </ol>
        </article>
      </section>

      <section className="container section">
        <h2 className="section-title">Workshop & sertifikasi</h2>
        <p className="section-sub">Saya beberapa kali mengikuti workshop seputar data untuk memperdalam analitik dan data science.</p>
        <div className="creds">
          {credentials.map((c) => (
            <article className="cred" key={c.title}>
              <div className="cred-year"><strong>{c.year}</strong><span>{c.type}</span></div>
              <div className="cred-body">
                <span className="cred-check">✓</span>
                <h3>{c.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">Perjalanan</h2>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title}>
              <span className="when">{t.when}</span>
              <h3>{t.title}</h3>
              <p className="where">{t.where}</p>
              <p>{t.note}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
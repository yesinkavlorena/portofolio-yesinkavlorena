import { useState } from "react";
import { profile } from "../data";
import { useLang } from "../i18n";

function Icon({ name }) {
  const p = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  if (name === "instagram")
    return (<svg {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>);
  if (name === "linkedin")
    return (<svg {...p}><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 11v6M8 7.5v.01M12 17v-6m0 3c0-2 1.5-3 3-3s2 1 2 3v3" /></svg>);
  return (<svg {...p}><circle cx="6" cy="6" r="2.2" /><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="8" r="2.2" /><path d="M6 8.2v7.6M18 10.2c0 4-6 3-12 6" /></svg>);
}

const socials = [
  ["instagram", "Instagram", "@" + profile.instagram, "https://instagram.com/" + profile.instagram],
  ["linkedin", "LinkedIn", "Yesinka Vlorena Mutiasari", profile.linkedin],
  ["github", "GitHub", "yesinkavlorena", profile.github],
];

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.location.href = "mailto:" + profile.email;
    }
  };

  return (
    <section className="container section">
      <h2 className="section-title">{t("contact_title")}</h2>
      <p className="section-sub">{t("contact_sub")}</p>
      <div className="contact-grid">
        <article className="contact-hero">
          <h3>{t("lets_talk")}</h3>
          <p>{t("contact_text")}</p>
          <a className="ch-mail" href={"mailto:" + profile.email}>{profile.email}</a>
          <div className="btn-row">
            <a className="btn primary" href={"mailto:" + profile.email}>{t("send_email")}</a>
            <button className="btn ghost" onClick={copy}>{copied ? t("copied") : t("copy_email")}</button>
          </div>
        </article>

        <div className="social-list">
          {socials.map(([icon, label, value, href]) => (
            <a key={label} className="social" href={href} target="_blank" rel="noreferrer">
              <span className="si"><Icon name={icon} /></span>
              <span className="st"><strong>{label}</strong><span>{value}</span></span>
              <span className="arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
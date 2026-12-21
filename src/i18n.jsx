import { createContext, useContext, useEffect, useState } from "react";

// Teks antarmuka (menu, tombol, judul bagian) dalam dua bahasa
const ui = {
  id: {
    nav_home: "Beranda", nav_projects: "Proyek", nav_contact: "Kontak",
    brand_aria: "Beranda", theme_aria: "Ganti tema", menu_aria: "Buka menu", lang_aria: "Ganti bahasa",
    pill: "Mahasiswa tingkat akhir, terbuka untuk peluang di bidang data",
    view_projects: "Lihat proyek", contact_me: "Hubungi saya", photo_alt: "Foto Yesinka Vlorena Mutiasari",
    dc_title: "Dari data ke wawasan", dc1: "Kumpulkan", dc2: "Bersihkan", dc3: "Modelkan", dc4: "Visualisasikan",
    tech_label: "Bahasa pemrograman & teknologi keahlian saya",
    about: "Tentang saya", featured: "Proyek unggulan", view_github: "Lihat di GitHub",
    creds_title: "Workshop & sertifikasi",
    creds_sub: "Saya beberapa kali mengikuti workshop seputar data untuk memperdalam analitik dan data science.",
    journey: "Perjalanan",
    projects_title: "Proyek", projects_sub: "Beberapa karya dari tugas kuliah dan eksplorasi pribadi.",
    all: "Semua", view_project: "Lihat proyek",
    contact_title: "Kontak",
    contact_sub: "Punya pertanyaan, tawaran magang, atau ide kolaborasi? Hubungi saya lewat salah satu kanal di bawah.",
    lets_talk: "Mari berdiskusi",
    contact_text: "Terbuka untuk peluang di bidang data, kolaborasi proyek, dan diskusi seputar data analytics.",
    send_email: "Kirim email", copy_email: "Salin email", copied: "Tersalin ✓",
    doc_title: "Yesinka Vlorena Mutiasari | Portofolio",
  },
  en: {
    nav_home: "Home", nav_projects: "Projects", nav_contact: "Contact",
    brand_aria: "Home", theme_aria: "Toggle theme", menu_aria: "Open menu", lang_aria: "Change language",
    pill: "Final-year student, open to opportunities in data",
    view_projects: "View projects", contact_me: "Contact me", photo_alt: "Photo of Yesinka Vlorena Mutiasari",
    dc_title: "From data to insight", dc1: "Collect", dc2: "Clean", dc3: "Model", dc4: "Visualize",
    tech_label: "Programming languages & technologies I work with",
    about: "About me", featured: "Featured projects", view_github: "View on GitHub",
    creds_title: "Workshops & certifications",
    creds_sub: "I have attended several data workshops to deepen my skills in analytics and data science.",
    journey: "Journey",
    projects_title: "Projects", projects_sub: "A selection of coursework and personal exploration projects.",
    all: "All", view_project: "View project",
    contact_title: "Contact",
    contact_sub: "Have a question, an internship offer, or a collaboration idea? Reach me through any channel below.",
    lets_talk: "Let's talk",
    contact_text: "Open to opportunities in data, project collaboration, and conversations about data analytics.",
    send_email: "Send email", copy_email: "Copy email", copied: "Copied ✓",
    doc_title: "Yesinka Vlorena Mutiasari | Portfolio",
  },
};

// Nilai di data.js boleh string biasa, array, atau { id: ..., en: ... }
export function tr(v, lang) {
  if (v && typeof v === "object" && !Array.isArray(v) && "id" in v) return v[lang] ?? v.id;
  return v;
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    return saved === "en" || saved === "id" ? saved : "id";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.title = ui[lang].doc_title;
  }, [lang]);

  const value = { lang, setLang, t: (key) => ui[lang][key], L: (v) => tr(v, lang) };
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
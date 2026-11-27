import { useEffect, useState, type ReactNode } from "react";
import profilePhoto from "./assets/rafi-profile.jpg";
import loginShot from "./assets/prototype-login.jpg";
import profileShot from "./assets/prototype-profile.jpg";
import "./prototype.css";

const EMAIL = "rafi.arif2003@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/rafi-muhammad-arif-6a8568175/";
const GITHUB = "https://github.com/rafimhmdarif";

const copy = {
  id: {
    nav: ["Tentang", "Proyek", "Pengalaman", "Keahlian", "Kontak"], available: "Tersedia untuk kesempatan baru", role: "UI/UX Designer & Web Developer — Mahasiswa Teknik Informatika",
    intro: "Saya membangun pengalaman digital yang fungsional, cepat, dan nyaman digunakan—dari tampilan user sampai produk berbasis web.", projectsButton: "Lihat proyek", contactButton: "Mari berbicara", based: "Based in", projectsKicker: "01 — Karya pilihan", projectsTitle: "Proyek yang saya banggakan.", projectsSub: "Proyek dan pembelajaran yang pernah saya kerjakan.",
    prototype: "Prototipe aplikasi mobile", attendance: "Prototipe Aplikasi Absensi", attendanceDesc: "Prototipe antarmuka aplikasi absensi berbasis Flutter (halaman login, daftar, dan profil) yang saya buat saat magang mandiri di Direktorat Ajudan Jenderal TNI Angkatan Darat. Data pada tampilan adalah data contoh.",
    learning: "Pembelajaran", independent: "Studi Independen Bersertifikat", independentDesc: "Belajar Cloud Computing, UI/UX Design, Web Development, dan Fullstack Development di PT TalentHub Digital Indonesia.", groupProject: "Proyek kelompok", carSite: "Website Jual Beli Mobil", carDesc: "Website jual beli mobil yang dikerjakan bersama tim di Universitas Widyatama.",
    toolbox: "Toolbox", tech: "Tech stack", certificate: "Sertifikasi", certificates: "Sertifikat", certDesc: "Programming Essentials in C (Cisco), Magang Mandiri dan Studi Independen Bersertifikat.", journey: "02 — Perjalanan", journeyTitle: "Belajar dengan melakukan.", journeySub: "Pengalaman yang membentuk cara saya berpikir dan bekerja.", now: "Sekarang", nowTitle: "Sedang dipelajari & dibuat", nowDesc: "Menyusun skripsi Teknik Informatika di Universitas Widyatama sambil memperdalam pengembangan web dan Flutter.", thesis: "Skripsi", webDev: "Web Development", contactKicker: "03 — Kontak", contactTitle: "Punya ide menarik?", contactLine: "Mari bikin bareng.", cvIndonesia: "Unduh CV Indonesia", cvEnglish: "Unduh CV Inggris", footer: "© 2026 Rafi Muhammad Arif", top: "Ke bagian atas", openMenu: "Buka menu navigasi", light: "Aktifkan mode terang", dark: "Aktifkan mode gelap"
  },
  en: {
    nav: ["About", "Projects", "Experience", "Skills", "Contact"], available: "Open to new opportunities", role: "UI/UX Designer & Web Developer — Informatics Engineering Student",
    intro: "I build functional, fast, and user-friendly digital experiences—from user interfaces to web-based products.", projectsButton: "View projects", contactButton: "Let’s talk", based: "Based in", projectsKicker: "01 — Selected work", projectsTitle: "Projects I’m proud of.", projectsSub: "Projects and learning experiences I’ve worked on.",
    prototype: "Mobile app prototype", attendance: "Attendance App Prototype", attendanceDesc: "A Flutter-based attendance app interface prototype (login, sign-up, and profile screens) created during my independent internship at the Directorate General of Adjutant of the Indonesian Army. The displayed data is sample data.",
    learning: "Learning", independent: "Certified Independent Study", independentDesc: "Studied Cloud Computing, UI/UX Design, Web Development, and Fullstack Development at PT TalentHub Digital Indonesia.", groupProject: "Team project", carSite: "Car Marketplace Website", carDesc: "A car marketplace website developed with a team at Universitas Widyatama.",
    toolbox: "Toolbox", tech: "Tech stack", certificate: "Certification", certificates: "Certificates", certDesc: "Programming Essentials in C (Cisco), Independent Internship, and Certified Independent Study.", journey: "02 — Journey", journeyTitle: "Learning by doing.", journeySub: "Experiences that shaped the way I think and work.", now: "Currently", nowTitle: "Currently learning & building", nowDesc: "Working on my Informatics Engineering thesis at Universitas Widyatama while deepening my web development and Flutter skills.", thesis: "Thesis", webDev: "Web Development", contactKicker: "03 — Contact", contactTitle: "Have an interesting idea?", contactLine: "Let’s build it together.", cvIndonesia: "Download CV (Indonesian)", cvEnglish: "Download CV (English)", footer: "© 2026 Rafi Muhammad Arif", top: "Back to top", openMenu: "Open navigation menu", light: "Enable light mode", dark: "Enable dark mode"
  }
};

const timeline = [
  {
    title: "Magang Mandiri", en: "Independent Internship",
    role: "Direktorat Ajudan Jenderal TNI Angkatan Darat",
    date: "Sep 2024 – Jan 2025",
  },
  {
    title: "Studi Independen Bersertifikat", en: "Certified Independent Study",
    role: "PT TalentHub Digital Indonesia",
    date: "Feb 2024 – Jun 2024",
  },
  {
    title: "Ketua Bidang Seni dan Olahraga", en: "Arts and Sports Division Lead",
    role: "HIMATIF, Universitas Widyatama",
    date: "Okt 2023 – Agu 2024",
  },
  {
    title: "Member GDSC Widyatama", en: "GDSC Widyatama Member",
    role: "Google Developer Student Club",
    date: "Okt 2023 – Agu 2024",
  },
  {
    title: "Staff Divisi Seni dan Olahraga", en: "Arts and Sports Division Staff",
    role: "HIMATIF, Universitas Widyatama",
    date: "Okt 2022 – Agu 2023",
  },
];

const techStack = ["Figma", "UI/UX Design", "HTML", "CSS", "JavaScript", "React", "Next.js", "Node.js", "MySQL", "Flutter", "Dart", "VS Code", "Git", "GitHub", "Vercel", "Postman (Basic)"];

const icons: Record<string, ReactNode> = {
  pin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18v12H3z" />
      <path d="m3 7 9 7 9-7" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
    </svg>
  ),
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <span className="icon">{icons[name]}</span>;
}

// Baca tema tersimpan satu kali di awal, supaya pilihan tema tidak tertimpa
// saat komponen pertama kali dirender (termasuk di React StrictMode).
function getInitialDark(): boolean {
  try {
    const saved = localStorage.getItem("rafi-theme");
    if (saved) return saved === "dark";
  } catch {
    // localStorage bisa diblokir; abaikan dan ikuti preferensi sistem
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function App() {
  const [dark, setDark] = useState(getInitialDark);
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"id" | "en">(() => localStorage.getItem("rafi-language") === "en" ? "en" : "id");
  const t = copy[language];

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("rafi-theme", dark ? "dark" : "light");
    } catch {
      // abaikan
    }
  }, [dark]);

  useEffect(() => { localStorage.setItem("rafi-language", language); }, [language]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#about" aria-label={t.top}>
          RA<span>.</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={t.openMenu}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
          {t.nav.map((label, index) => (
            <button key={label} onClick={() => scrollTo(["about", "projects", "experience", "skills", "contact"][index])}>
              {label}
            </button>
          ))}
        </nav>
        <div className="header-controls">
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label={dark ? t.light : t.dark}
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
          <button
            className="language-toggle"
            onClick={() => setLanguage(language === "id" ? "en" : "id")}
            aria-label="Switch language"
          >
            {language === "id" ? "EN" : "ID"}
          </button>
        </div>
      </header>

      <section className="hero section-shell" id="about">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" /> {t.available}
          </div>
          <h1>
            Rafi Muhammad <span>Arif</span>
          </h1>
          <p className="hero-role">{t.role}</p>
          <p className="hero-intro">
            {t.intro}
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={() => scrollTo("projects")}>
              {t.projectsButton} <Icon name="arrow" />
            </button>
            <a className="text-link" href={`mailto:${EMAIL}`}>
              {t.contactButton}
            </a>
          </div>

          <div className="contact-line">
            <span>
              <Icon name="pin" /> Bandung, Indonesia
            </span>
            <a href={`mailto:${EMAIL}`}>
              <Icon name="mail" /> {EMAIL}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-card">
            <img className="portrait-photo" src={profilePhoto} alt="Potret Rafi Muhammad Arif" />
            <div className="portrait-grid" />
          </div>
          <div className="hero-stamp">
            <span>{t.based}</span>
            <strong>BDG</strong>
          </div>
        </div>
      </section>

      <section className="section-shell projects-section" id="projects">
        <div className="section-heading">
          <div>
            <span className="section-kicker">{t.projectsKicker}</span>
            <h2>{t.projectsTitle}</h2>
          </div>
          <p>{t.projectsSub}</p>
        </div>

        <div className="bento-grid">
          <article className="project-card featured">
            <div className="project-image screens">
              <img
                className="shot shot-login"
                src={loginShot}
                alt="Halaman login prototipe aplikasi absensi"
              />
              <img
                className="shot shot-profile"
                src={profileShot}
                alt="Halaman profil prototipe aplikasi absensi"
              />
              <span className="project-number">01</span>
            </div>
            <div className="project-content">
              <div>
                <span className="card-label">{t.prototype}</span>
                <h3>{t.attendance}</h3>
                <p>
                  {t.attendanceDesc}
                </p>
              </div>
              <div className="tags">
                <span>Flutter</span>
                <span>Dart</span>
              </div>
            </div>
          </article>

          <article className="project-card compact blue-card">
            <span className="project-number">02</span>
            <div className="mini-window">
              <span />
              <span />
              <span />
              <div>UI</div>
            </div>
            <span className="card-label">{t.learning}</span>
            <h3>{t.independent}</h3>
            <p>
              {t.independentDesc}
            </p>
          </article>

          <article className="project-card compact">
            <span className="project-number">03</span>
            <div className="project-orbit" aria-hidden="true">
              <span>WEB</span>
            </div>
            <span className="card-label">{t.groupProject}</span>
            <h3>{t.carSite}</h3>
            <p>{t.carDesc}</p>
          </article>

          <article className="project-card stack-card" id="skills">
            <span className="card-label">{t.toolbox}</span>
            <h3>{t.tech}</h3>
            <div className="stack-list">
              {techStack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>

          <article className="project-card certificate-card">
            <span className="card-label">{t.learning}</span>
            <h3>{t.certificates}</h3>
            <div className="certificate-row">
              <div>
                <strong>3</strong>
                <span>{t.certificates}</span>
              </div>
              <p>{t.certDesc}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-shell">
          <div className="section-heading light-heading">
            <div>
              <span className="section-kicker">{t.journey}</span>
              <h2>{t.journeyTitle}</h2>
            </div>
            <p>{t.journeySub}</p>
          </div>

          <div className="experience-layout">
            <div className="timeline">
              {timeline.map(({ title, en, role, date }, index) => (
                <article className="timeline-item" key={`${title}-${date}`}>
                  <span className="timeline-index">0{index + 1}</span>
                  <div>
                    <h3>{language === "id" ? title : en}</h3>
                    <p>{role}</p>
                  </div>
                  <time>{date}</time>
                </article>
              ))}
            </div>

            <aside className="learning-card">
              <span className="card-label">{t.now}</span>
              <h3>{t.nowTitle}</h3>
              <p>
                {t.nowDesc}
              </p>
              <div className="learning-footer">
                <span>{t.thesis}</span>
                <span>Flutter</span>
                <span>{t.webDev}</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <span className="section-kicker">{t.contactKicker}</span>
        <h2>
          {t.contactTitle}
          <br />
          {t.contactLine}
        </h2>
        <a className="contact-email" href={`mailto:${EMAIL}`}>
          {EMAIL} <Icon name="arrow" />
        </a>
        <div className="cv-actions">
          <a className="primary-button" href="/cv-indonesia.pdf" download>
            {t.cvIndonesia}
          </a>
          <a className="text-link" href="/cv-english.pdf" download>
            {t.cvEnglish}
          </a>
        </div>
      </section>

      <footer>
        <a className="brand" href="#about">
          RA<span>.</span>
        </a>
        <p>{t.footer}</p>
        <div className="socials">
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </div>
      </footer>
    </main>
  );
}

export default App;

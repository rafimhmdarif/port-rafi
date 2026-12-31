import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import profilePhoto from "./assets/rafi-profile.jpg";
import loginShot from "./assets/prototype-login.jpg";
import instansiHome from "./assets/instansi-beranda.png";
import instansiApproval from "./assets/instansi-persetujuan.png";
import instansiDashboard from "./assets/instansi-dasbor.png";
import instansiReport from "./assets/instansi-laporan.png";
import "./contact-menu.css";
import "./instansi.css";
import "./cv.css";
import profileShot from "./assets/prototype-profile.jpg";

const EMAIL = "rafi.arif2003@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/rafi-muhammad-arif-6a8568175/";
const GITHUB = "https://github.com/rafimhmdarif";
const WHATSAPP = "https://wa.me/6281225605128";
// File CV ada di folder public, satu PDF per posisi dan bahasa.
const cvFile = (role: "UIUX" | "Fullstack", lang: "id" | "en") =>
  `/CV_Rafi_Muhammad_Arif_${role}_${lang.toUpperCase()}.pdf`;

type Lang = "id" | "en";
type Filter = "all" | "web" | "mobile";

const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const sectionIds = ["about", "projects", "skills", "experience", "contact"];

const copy = {
  id: {
    nav: ["Tentang", "Proyek", "Keahlian", "Pengalaman", "Kontak"],
    available: "Tersedia untuk kesempatan baru",
    role: "UI/UX Designer & Web Developer — Lulusan Teknik Informatika",
    roles: ["UI/UX Designer", "Web Developer", "Full-stack Builder"],
    iAm: "Saya seorang",
    intro:
      "Saya membangun pengalaman digital yang fungsional, cepat, dan nyaman digunakan—dari tampilan user sampai produk berbasis web.",
    projectsButton: "Lihat proyek",
    contactButton: "Mari berbicara",
    based: "Based in",
    projectsKicker: "01 — Karya pilihan",
    projectsTitle: "Proyek yang saya banggakan.",
    projectsSub: "Aplikasi yang saya rancang dan bangun sendiri.",
    filterAll: "Semua",
    filterWeb: "Web",
    filterMobile: "Mobile",
    live: "Lihat demo",
    code: "Kode",
    toolboxKicker: "02 — Keahlian",
    toolboxTitle: "Toolbox saya.",
    toolboxSub: "Teknologi dan alat yang saya pakai sehari-hari.",
    statProjects: "Proyek",
    statTech: "Teknologi",
    statCerts: "Sertifikat",
    statExp: "Pengalaman",
    journey: "03 — Perjalanan",
    journeyTitle: "Belajar dengan melakukan.",
    journeySub: "Pengalaman yang membentuk cara saya berpikir dan bekerja.",
    now: "Sekarang",
    nowTitle: "Sedang mempelajari & memperdalam ilmu baru.",
    nowDesc:
      "Saya terus mengasah kemampuan dan membuka peluang baru di dunia digital.",
    nowItems: [
      { title: "Flutter & Dart", text: "Memperdalam pengembangan aplikasi mobile." },
      { title: "AI Development", text: "Mempelajari cara membangun produk dengan AI." },
      { title: "Web Development", text: "Terus membangun proyek web full-stack." },
      { title: "Klien jasa web", text: "Mencari klien yang butuh jasa pembuatan website." },
      { title: "Digital Marketing", text: "Mendalami pemasaran digital." },
      { title: "Dunia digital", text: "Mengikuti teknologi dan tren digital terbaru." },
    ],
    openSite: "Buka website",
    details: "Lihat detail",
    close: "Tutup",
    mainFeatures: "Fitur utama",
    gallery: "Tampilan",
    roleLabel: "Peran",
    contactKicker: "04 — Kontak",
    contactTitle: "Punya ide menarik?",
    contactLine: "Mari bikin bareng.",
    copyEmail: "Salin email",
    copied: "Tersalin!",
    cvUiux: "Unduh CV UI/UX",
    cvFullstack: "Unduh CV Fullstack",
    cvOther: "Versi bahasa Inggris:",
    footer: "© 2026 Rafi Muhammad Arif",
    top: "Ke bagian atas",
    openMenu: "Buka menu navigasi",
    light: "Aktifkan mode terang",
    dark: "Aktifkan mode gelap",
  },
  en: {
    nav: ["About", "Projects", "Skills", "Experience", "Contact"],
    available: "Open to new opportunities",
    role: "UI/UX Designer & Web Developer — Informatics Engineering Graduate",
    roles: ["UI/UX Designer", "Web Developer", "Full-stack Builder"],
    iAm: "I'm a",
    intro:
      "I build functional, fast, and user-friendly digital experiences—from user interfaces to web-based products.",
    projectsButton: "View projects",
    contactButton: "Let’s talk",
    based: "Based in",
    projectsKicker: "01 — Selected work",
    projectsTitle: "Projects I’m proud of.",
    projectsSub: "Apps I designed and built myself.",
    filterAll: "All",
    filterWeb: "Web",
    filterMobile: "Mobile",
    live: "Live demo",
    code: "Code",
    toolboxKicker: "02 — Skills",
    toolboxTitle: "My toolbox.",
    toolboxSub: "Technologies and tools I use day to day.",
    statProjects: "Projects",
    statTech: "Technologies",
    statCerts: "Certificates",
    statExp: "Experiences",
    journey: "03 — Journey",
    journeyTitle: "Learning by doing.",
    journeySub: "Experiences that shaped the way I think and work.",
    now: "Right now",
    nowTitle: "Learning & deepening new skills.",
    nowDesc:
      "I keep sharpening my skills and opening up new opportunities in the digital world.",
    nowItems: [
      { title: "Flutter & Dart", text: "Going deeper into mobile app development." },
      { title: "AI Development", text: "Learning how to build products with AI." },
      { title: "Web Development", text: "Building more full-stack web projects." },
      { title: "Web clients", text: "Looking for clients who need website services." },
      { title: "Digital Marketing", text: "Learning digital marketing." },
      { title: "Digital world", text: "Keeping up with the latest digital tech and trends." },
    ],
    openSite: "Open website",
    details: "View details",
    close: "Close",
    mainFeatures: "Key features",
    gallery: "Screens",
    roleLabel: "Role",
    contactKicker: "04 — Contact",
    contactTitle: "Have an interesting idea?",
    contactLine: "Let’s build it together.",
    copyEmail: "Copy email",
    copied: "Copied!",
    cvUiux: "Download UI/UX CV",
    cvFullstack: "Download Full-Stack CV",
    cvOther: "Indonesian version:",
    footer: "© 2026 Rafi Muhammad Arif",
    top: "Back to top",
    openMenu: "Open navigation menu",
    light: "Enable light mode",
    dark: "Enable dark mode",
  },
};

type Project = {
  id: string;
  type: Exclude<Filter, "all">;
  title: Record<Lang, string>;
  label: Record<Lang, string>;
  desc: Record<Lang, string>;
  role: Record<Lang, string>;
  features: Record<Lang, string[]>;
  note?: Record<Lang, string>;
  tags: string[];
  live?: string;
  liveLabel?: Record<Lang, string>;
  liveAlt?: { href: string; label: Record<Lang, string> };
  liveOffline?: boolean;
  code?: string;
};

const soloRole = { id: "Pengembang tunggal (full-stack)", en: "Solo developer (full-stack)" };

const FIGMA_INSTANSI = "https://www.figma.com/proto/l2rYjvgHATLqFlrmz7qvCv/";

const projects: Project[] = [
  {
    id: "instansi",
    type: "mobile",
    title: { id: "Absensi Real-time Instansi", en: "Real-time Attendance for Government Offices" },
    label: { id: "Konsep pribadi · UI/UX", en: "Personal concept · UI/UX" },
    desc: {
      id: "Konsep aplikasi absensi untuk instansi pemerintahan. Pegawai absen dengan GPS dan selfie serta mengajukan izin lewat HP, sedangkan atasan memantau tim dan memutuskan pengajuan dari HP atau desktop.",
      en: "An attendance app concept for government offices. Employees check in with GPS and a selfie and request leave on mobile, while supervisors monitor the team and decide on requests from mobile or desktop.",
    },
    role: { id: "UI/UX Designer (proyek pribadi)", en: "UI/UX Designer (personal project)" },
    features: {
      id: [
        "28 layar yang saling terhubung: mobile untuk pegawai, mobile dan desktop untuk atasan",
        "Absen masuk dengan verifikasi lokasi GPS dan selfie",
        "Pengajuan izin, cuti, dan sakit, dengan formulir yang menyesuaikan jenisnya",
        "Persetujuan izin: setujui, tolak, atau batalkan keputusan",
        "Dasbor atasan yang menonjolkan hal yang perlu ditindaklanjuti",
        "Laporan mingguan, aturan absensi, dan alur lupa kata sandi",
      ],
      en: [
        "28 connected screens: mobile for employees, mobile and desktop for supervisors",
        "Check-in with GPS location and selfie verification",
        "Permission, annual leave, and sick leave requests, with forms that adapt to each type",
        "Leave approval: approve, reject, or undo a decision",
        "A supervisor dashboard that highlights what needs action",
        "Weekly report, attendance rules, and a forgot-password flow",
      ],
    },
    note: {
      id: "Ini prototipe Figma, bukan aplikasi jadi. Semua nama dan angka adalah data contoh.",
      en: "This is a Figma prototype, not a finished app. All names and numbers are sample data, and the interface is in Indonesian.",
    },
    tags: ["Figma", "UI/UX Design", "Prototyping"],
    live: `${FIGMA_INSTANSI}?node-id=5-2&starting-point-node-id=5%3A2&scaling=scale-down`,
    liveLabel: { id: "Coba prototipe", en: "Try prototype" },
    liveAlt: {
      href: `${FIGMA_INSTANSI}?node-id=2003-37&starting-point-node-id=2003%3A37&scaling=scale-down`,
      label: { id: "Versi desktop", en: "Desktop version" },
    },
  },
  {
    id: "rma",
    type: "web",
    title: { id: "RMA Motors", en: "RMA Motors" },
    label: { id: "Proyek pribadi · Full-stack", en: "Personal project · Full-stack" },
    desc: {
      id: "Marketplace mobil bekas: pencarian dan filter, galeri foto, favorit, pasang iklan, dan checkout dengan simulasi pembayaran. Dibangun ulang dari proyek kelompok kuliah.",
      en: "A used-car marketplace: search and filters, photo galleries, favorites, seller listings, and checkout with simulated payment. Rebuilt from a university group project.",
    },
    role: soloRole,
    features: {
      id: [
        "Pencarian dan filter (merek, model, tahun, transmisi) dengan pengurutan harga",
        "Galeri foto di setiap mobil, lengkap dengan thumbnail dan navigasi",
        "Favorit, serta pasang iklan: tambah, ubah, hapus, dan tandai terjual (hingga 4 foto per mobil)",
        "Checkout dengan simulasi pembayaran dan status pesanan",
        "Login aman: sesi cookie httpOnly dan password ter-hash (bcrypt)",
        "Mencegah pemesanan ganda lewat transaksi database; foto di Vercel Blob, database PostgreSQL di Neon",
      ],
      en: [
        "Search and filters (brand, model, year, transmission) with price sorting",
        "A photo gallery on every car, with thumbnails and navigation",
        "Favorites, plus seller listings: add, edit, delete, and mark as sold (up to 4 photos per car)",
        "Checkout with simulated payment and order status",
        "Secure login: httpOnly cookie sessions and hashed passwords (bcrypt)",
        "Double-booking prevented with database transactions; photos on Vercel Blob, PostgreSQL on Neon",
      ],
    },
    note: {
      id: "Dibangun ulang dari proyek kelompok kuliah. Pembayaran hanya simulasi, dan data mobil hanya contoh.",
      en: "Rebuilt from a university group project. Payments are simulated and the car data is sample data.",
    },
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    live: "https://rma-motors.vercel.app",
    liveOffline: true,
    code: "https://github.com/rafimhmdarif/RMA-Motors",
  },
  {
    id: "nusair",
    type: "web",
    title: { id: "NUSAIR", en: "NUSAIR" },
    label: { id: "Proyek pribadi · Full-stack", en: "Personal project · Full-stack" },
    desc: {
      id: "Website eksplorasi wisata Indonesia: 18 destinasi dengan pencarian dan filter, pemesanan tiket, simulasi pembayaran, dan login dengan JWT.",
      en: "An Indonesian travel exploration site: 18 destinations with search and filters, ticket booking, simulated payment, and JWT-based login.",
    },
    role: soloRole,
    features: {
      id: [
        "Menjelajahi 18 destinasi wisata (populer dan hidden gems) dengan pencarian dan filter kategori",
        "Halaman detail destinasi berisi informasi dan harga tiket",
        "Pemesanan tiket dengan total harga otomatis dan simulasi pembayaran (QRIS, transfer bank, e-wallet)",
        "Halaman My Booking untuk riwayat pemesanan dan status pembayaran",
        "Register dan login dengan autentikasi JWT",
        "Monorepo: frontend Next.js dan backend NestJS dengan Prisma + PostgreSQL (Neon), di-deploy di Vercel",
      ],
      en: [
        "Browse 18 tourist destinations (popular and hidden gems) with search and category filters",
        "Destination detail pages with information and ticket prices",
        "Ticket booking with automatic totals and simulated payment (QRIS, bank transfer, e-wallet)",
        "A My Booking page for booking history and payment status",
        "Register and login with JWT authentication",
        "Monorepo: Next.js frontend and NestJS backend with Prisma + PostgreSQL (Neon), deployed on Vercel",
      ],
    },
    note: {
      id: "Pembayaran hanya simulasi dan tidak terhubung ke payment gateway sungguhan.",
      en: "Payment is simulated and not connected to a real payment gateway.",
    },
    tags: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "JWT"],
    live: "https://nusair.vercel.app",
    liveOffline: true,
    code: "https://github.com/rafimhmdarif/nusair",
  },
  {
    id: "attendance",
    type: "mobile",
    title: { id: "Prototipe Aplikasi Absensi", en: "Attendance App Prototype" },
    label: { id: "Prototipe aplikasi mobile", en: "Mobile app prototype" },
    desc: {
      id: "Prototipe antarmuka aplikasi absensi berbasis Flutter (halaman login, daftar, dan profil) yang saya buat saat magang mandiri di Direktorat Ajudan Jenderal TNI Angkatan Darat. Data pada tampilan adalah data contoh.",
      en: "A Flutter-based attendance app interface prototype (login, sign-up, and profile screens) created during my independent internship at the Directorate of the Adjutant General, Indonesian Army. The displayed data is sample data.",
    },
    role: { id: "Pembuat prototipe antarmuka", en: "Interface prototype developer" },
    features: {
      id: [
        "Halaman login, daftar, dan profil",
        "Dibuat dengan Flutter dan Dart",
        "Dibuat saat magang mandiri di Direktorat Ajudan Jenderal TNI Angkatan Darat (Sep 2024 – Jan 2025)",
      ],
      en: [
        "Login, sign-up, and profile screens",
        "Built with Flutter and Dart",
        "Created during my independent internship at the Directorate of the Adjutant General, Indonesian Army (Sep 2024 – Jan 2025)",
      ],
    },
    note: {
      id: "Ini prototipe antarmuka. Data pada tampilan adalah data contoh.",
      en: "This is an interface prototype. The displayed data is sample data.",
    },
    tags: ["Flutter", "Dart"],
  },
  {
    id: "study",
    type: "web",
    title: { id: "CybersJob — Desain UI/UX Portal Lowongan Kerja", en: "CybersJob — Job Portal UI/UX Design" },
    label: { id: "Final project Studi Independen · UI/UX", en: "Independent Study final project · UI/UX" },
    desc: {
      id: "Desain UI/UX portal lowongan kerja CybersJob untuk final project Studi Independen Bersertifikat di PT TalentHub Digital Indonesia. Di proyek tim ini, saya berperan sebagai UI/UX designer.",
      en: "UI/UX design of the CybersJob job portal for the final project of the Certified Independent Study at PT TalentHub Digital Indonesia. In this team project, I worked as the UI/UX designer.",
    },
    role: { id: "UI/UX Designer (proyek tim)", en: "UI/UX Designer (team project)" },
    features: {
      id: [
        "Beranda dengan banner utama dan navigasi menu",
        "Halaman Lowongan Kerja dengan pencarian, filter lokasi, dan kategori program",
        "Halaman Program & Events beserta pencarian",
        "Bantuan & Tips dalam bentuk daftar artikel",
        "Halaman pendaftaran kandidat dan halaman Kemitraan dengan paket (Basic dan Premium)",
        "Footer, serta tombol bantuan yang selalu terlihat",
      ],
      en: [
        "Home page with a main banner and navigation menu",
        "Job listings page with search, location filter, and program categories",
        "Programs & Events page with search",
        "Help & Tips as an article list",
        "Candidate registration page and a Partnership page with packages (Basic and Premium)",
        "A footer, plus an always-visible help button",
      ],
    },
    note: {
      id: "Ini desain UI/UX untuk proyek tim, bukan situs yang online. Kode sumbernya tidak tersedia, jadi hasilnya ditampilkan lewat screenshot desain.",
      en: "This is the UI/UX design for a team project, not a live site. The source code is not available, so the work is shown through design screenshots.",
    },
    tags: ["UI/UX Design", "Figma", "Web Design"],
  },
];

// Screenshot desain CybersJob: file src/assets/study-*.png (urut sesuai nama file).
const studyModules = import.meta.glob<string>("./assets/study-*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

// Screenshot beranda situs yang sudah online: src/assets/shot-rma.jpg dan shot-nusair.jpg.
const siteShotModules = import.meta.glob<string>("./assets/shot-*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

function siteShot(name: string): string | undefined {
  return Object.entries(siteShotModules).find(([path]) => path.includes(`shot-${name}.`))?.[1];
}

type Shot = { src: string; caption: Record<Lang, string> };

const studyCaptions: Record<string, Record<Lang, string>> = {
  beranda: { id: "Beranda", en: "Home" },
  lowongan: { id: "Lowongan Kerja", en: "Job listings" },
  program: { id: "Program & Events", en: "Programs & Events" },
  artikel: { id: "Bantuan & Tips (Artikel)", en: "Help & Tips (Articles)" },
  kandidat: { id: "Pendaftaran Kandidat", en: "Candidate registration" },
  kemitraan: { id: "Kemitraan", en: "Partnership" },
  footer: { id: "Footer", en: "Footer" },
};

const studyShots: Shot[] = Object.entries(studyModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => {
    const key = Object.keys(studyCaptions).find((k) => path.includes(k));
    return {
      src,
      caption: (key && studyCaptions[key]) || { id: "Screenshot", en: "Screenshot" },
    };
  });

function galleryOf(id: string): Shot[] {
  if (id === "instansi") {
    return [
      { src: instansiHome, caption: { id: "Beranda pegawai", en: "Employee home" } },
      { src: instansiApproval, caption: { id: "Persetujuan izin", en: "Leave approval" } },
      { src: instansiDashboard, caption: { id: "Dasbor atasan (desktop)", en: "Supervisor dashboard (desktop)" } },
      { src: instansiReport, caption: { id: "Laporan mingguan (desktop)", en: "Weekly report (desktop)" } },
    ];
  }
  if (id === "attendance") {
    return [
      { src: loginShot, caption: { id: "Login", en: "Login" } },
      { src: profileShot, caption: { id: "Profil", en: "Profile" } },
    ];
  }
  if (id === "study") return studyShots;
  if (id === "rma" || id === "nusair") {
    const src = siteShot(id);
    return src ? [{ src, caption: { id: "Beranda", en: "Home page" } }] : [];
  }
  return [];
}

const timeline = [
  {
    title: "Magang Mandiri",
    en: "Independent Internship",
    role: "Direktorat Ajudan Jenderal TNI Angkatan Darat",
    date: "Sep 2024 – Jan 2025",
  },
  {
    title: "Studi Independen Bersertifikat",
    en: "Certified Independent Study",
    role: "PT TalentHub Digital Indonesia",
    date: "Feb 2024 – Jun 2024",
  },
  {
    title: "Ketua Bidang Seni dan Olahraga",
    en: "Arts and Sports Division Lead",
    role: "HIMATIF, Universitas Widyatama",
    date: "Okt 2023 – Agu 2024",
  },
  {
    title: "Member GDSC Widyatama",
    en: "GDSC Widyatama Member",
    role: "Google Developer Student Club",
    date: "Okt 2023 – Agu 2024",
  },
  {
    title: "Staff Divisi Seni dan Olahraga",
    en: "Arts and Sports Division Staff",
    role: "HIMATIF, Universitas Widyatama",
    date: "Okt 2022 – Agu 2023",
  },
];

const techStack = [
  "Figma",
  "UI/UX Design",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "MySQL",
  "Prisma",
  "Tailwind CSS",
  "Flutter",
  "Dart",
  "VS Code",
  "Git",
  "GitHub",
  "Vercel",
  "Postman (Basic)",
];

const CERTIFICATES = 3;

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
  external: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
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

// ---------- Helper interaksi ----------

// Simpan posisi kursor di elemen (dipakai efek sorot/spotlight lewat CSS).
function pointer(e: ReactMouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

// Sorot + sedikit miring 3D mengikuti kursor.
function tiltMove(e: ReactMouseEvent<HTMLElement>) {
  pointer(e);
  if (reduced) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${(px * 9).toFixed(2)}deg`);
  el.style.setProperty("--rx", `${(-py * 9).toFixed(2)}deg`);
}

function tiltLeave(e: ReactMouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

const delay = (n: number) => ({ "--d": `${n * 80}ms` }) as CSSProperties;

function useTypewriter(words: string[]) {
  const [text, setText] = useState(words[0] ?? "");
  useEffect(() => {
    if (reduced) return;
    let w = 0;
    let c = 0;
    let deleting = false;
    let timer = 0;
    const tick = () => {
      const word = words[w] ?? "";
      c += deleting ? -1 : 1;
      setText(word.slice(0, c));
      let wait = deleting ? 35 : 75;
      if (!deleting && c === word.length) {
        deleting = true;
        wait = 1500;
      } else if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        wait = 300;
      }
      timer = window.setTimeout(tick, wait);
    };
    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [words]);
  return reduced ? (words[0] ?? "") : text;
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(reduced ? to : 0);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - start) / 1000);
          setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

// ---------- Ilustrasi kartu proyek ----------

function ShotMock({ url, src }: { url: string; src: string }) {
  return (
    <div className="mock mock-shot" aria-hidden="true">
      <div className="mock-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <img src={src} alt="" />
    </div>
  );
}

function RmaVisual() {
  const shot = siteShot("rma");
  if (shot) return <ShotMock url="rma-motors.vercel.app" src={shot} />;
  return (
    <div className="mock mock-rma" aria-hidden="true">
      <div className="mock-bar">
        <i />
        <i />
        <i />
        <span>rma-motors.vercel.app</span>
      </div>
      <div className="mock-body">
        <small>MARKETPLACE MOBIL BEKAS</small>
        <strong>
          Beli mobil <em>impianmu.</em>
        </strong>
        <svg viewBox="0 0 120 50" className="mock-car">
          <path d="M8 32c0-3 2-5 5-6l9-12c2-3 5-4 8-4h38c4 0 7 1 9 4l11 12c6 1 10 3 10 8v4c0 2-1 3-3 3h-5a8 8 0 0 1-16 0H46a8 8 0 0 1-16 0h-8c-2 0-4-1-4-3v-6Zm22-6h22V16H34l-4 10Zm30 0h24L74 16H60v10Z" />
          <circle cx="38" cy="42" r="5" />
          <circle cx="86" cy="42" r="5" />
        </svg>
        <div className="mock-search">
          <span />
          <span />
          <span />
          <b />
        </div>
      </div>
    </div>
  );
}

function NusairVisual() {
  const shot = siteShot("nusair");
  if (shot) return <ShotMock url="nusair.vercel.app" src={shot} />;
  return (
    <div className="mock mock-nusair" aria-hidden="true">
      <div className="mock-bar">
        <i />
        <i />
        <i />
        <span>nusair.vercel.app</span>
      </div>
      <div className="mock-body">
        <small>DISCOVER INDONESIA</small>
        <strong>
          Jelajahi yang <em>tersembunyi.</em>
        </strong>
        <svg viewBox="0 0 160 60" className="mock-mount">
          <path d="M0 60 38 18l14 16 20-30 28 38 14-14 46 32H0Z" />
        </svg>
        <div className="mock-search">
          <span />
          <span />
          <b />
        </div>
      </div>
    </div>
  );
}

function PrototypeVisual() {
  return (
    <div className="mock-screens" aria-hidden="true">
      <img className="shot shot-login" src={loginShot} alt="" />
      <img className="shot shot-profile" src={profileShot} alt="" />
    </div>
  );
}

function StudyVisual() {
  const shots = studyShots.slice(0, 2);
  if (shots.length === 0) {
    return (
      <div className="study-fallback" aria-hidden="true">
        <span>UI/UX</span>
        <span>{"</>"}</span>
      </div>
    );
  }
  return (
    <div className="mock-screens" aria-hidden="true">
      {shots.map((shot, i) => (
        <img
          key={shot.src}
          className={`shot shot-free ${i === 0 ? "shot-login" : "shot-profile"}`}
          src={shot.src}
          alt=""
        />
      ))}
    </div>
  );
}

function InstansiVisual() {
  return (
    <div className="instansi-visual" aria-hidden="true">
      <img className="instansi-desktop" src={instansiDashboard} alt="" />
      <img className="instansi-phone" src={instansiHome} alt="" />
    </div>
  );
}

function ProjectVisual({ id }: { id: string }) {
  if (id === "instansi") return <InstansiVisual />;
  if (id === "rma") return <RmaVisual />;
  if (id === "nusair") return <NusairVisual />;
  if (id === "study") return <StudyVisual />;
  return <PrototypeVisual />;
}

// Latar bergaya hero (grid + cahaya) yang dipakai di setiap bagian.
function SectionBg({ variant }: { variant: "a" | "b" | "c" }) {
  return (
    <div className={`hero-bg sec-bg ${variant}`} aria-hidden="true">
      <span className="blob b1" />
      <span className="blob b2" />
      <span className="spotlight" />
    </div>
  );
}

function ProjectModal({
  project,
  language,
  onClose,
}: {
  project: Project;
  language: Lang;
  onClose: () => void;
}) {
  const t = copy[language];
  const closeRef = useRef<HTMLButtonElement>(null);
  const gallery = galleryOf(project.id);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label={t.close}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="modal-visual project-visual">
          <ProjectVisual id={project.id} />
        </div>

        <div className="modal-body">
          <span className="card-label">{project.label[language]}</span>
          <h3 id="modal-title">{project.title[language]}</h3>
          <p className="modal-desc">{project.desc[language]}</p>

          <h4>{t.mainFeatures}</h4>
          <ul className="feature-list">
            {project.features[language].map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          {gallery.length > 0 && (
            <>
              <h4>{t.gallery}</h4>
              <div className={`gallery gallery-${project.id}`}>
                {gallery.map((g) => (
                  <figure key={g.src}>
                    <img src={g.src} alt={`${project.title[language]} — ${g.caption[language]}`} />
                    <figcaption>{g.caption[language]}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}

          <p className="modal-role">
            <b>{t.roleLabel}:</b> {project.role[language]}
          </p>
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.note && <p className="modal-note">{project.note[language]}</p>}

          {(project.live || project.code) && (
            <div className="project-links modal-links">
              {project.live && (
                <a className="pill-link solid" href={project.live} target="_blank" rel="noreferrer">
                  {project.liveLabel?.[language] ?? t.openSite} <Icon name="external" />
                </a>
              )}
              {project.liveAlt && (
                <a className="pill-link" href={project.liveAlt.href} target="_blank" rel="noreferrer">
                  {project.liveAlt.label[language]} <Icon name="external" />
                </a>
              )}
              {project.code && (
                <a className="pill-link" href={project.code} target="_blank" rel="noreferrer">
                  GitHub <Icon name="external" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Halaman ----------

function getInitialDark(): boolean {
  try {
    const saved = localStorage.getItem("rafi-theme");
    if (saved) return saved === "dark";
  } catch {
    // localStorage bisa diblokir; ikuti preferensi sistem
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getInitialLanguage(): Lang {
  try {
    return localStorage.getItem("rafi-language") === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

function App() {
  const [dark, setDark] = useState(getInitialDark);
  const [language, setLanguage] = useState<Lang>(getInitialLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);
  const closeModal = useCallback(() => setOpenId(null), []);
  const barRef = useRef<HTMLDivElement>(null);
  const t = copy[language];
  const typed = useTypewriter(t.roles);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("rafi-theme", dark ? "dark" : "light");
    } catch {
      // abaikan
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem("rafi-language", language);
    } catch {
      // abaikan
    }
  }, [language]);

  // Menu kontak tertutup saat klik di luar menu atau tekan Escape.
  useEffect(() => {
    if (!contactOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!contactRef.current?.contains(e.target as Node)) setContactOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContactOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [contactOpen]);

  // Bar progres scroll + header yang berubah saat halaman digulir.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        barRef.current?.style.setProperty("--p", max > 0 ? String(h.scrollTop / max) : "0");
        setScrolled(h.scrollTop > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Menu aktif mengikuti bagian yang sedang terlihat.
  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => n !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  // Elemen muncul halus saat masuk layar.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter, language]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    setMenuOpen(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const shown = projects.filter((p) => filter === "all" || p.type === filter);
  const opened = projects.find((p) => p.id === openId) ?? null;
  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: t.filterAll },
    { key: "web", label: t.filterWeb },
    { key: "mobile", label: t.filterMobile },
  ];
  const marquee = [...techStack, ...techStack];

  return (
    <main>
      <div className="progress" ref={barRef} aria-hidden="true" />

      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <a className="brand" href="#about" aria-label={t.top}>
          RA<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
          {t.nav.map((label, index) => {
            const id = sectionIds[index] ?? "about";
            return (
              <button
                key={id}
                className={active === id ? "active" : ""}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            );
          })}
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
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={t.openMenu}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="fx hero-wrap" onMouseMove={pointer}>
        <div className="hero-bg" aria-hidden="true">
          <span className="blob b1" />
          <span className="blob b2" />
          <span className="spotlight" />
        </div>

        <section className="hero section-shell" id="about">
          <div className="hero-copy">
            <div className="eyebrow reveal">
              <span className="status-dot" /> {t.available}
            </div>
            <h1 className="reveal" style={delay(1)}>
              Rafi Muhammad <span>Arif</span>
            </h1>
            <p className="hero-typed reveal" style={delay(2)} aria-label={t.role}>
              {t.iAm} <b>{typed}</b>
              <i className="caret" />
            </p>
            <p className="hero-role reveal" style={delay(2)}>
              {t.role}
            </p>
            <p className="hero-intro reveal" style={delay(3)}>
              {t.intro}
            </p>

            <div className="hero-actions reveal" style={delay(4)}>
              <button className="primary-button" onClick={() => scrollTo("projects")}>
                {t.projectsButton} <Icon name="arrow" />
              </button>
              <div className="contact-choice" ref={contactRef}>
                <button
                  type="button"
                  className="text-link contact-toggle"
                  aria-expanded={contactOpen}
                  onClick={() => setContactOpen(!contactOpen)}
                >
                  {t.contactButton}
                </button>
                {contactOpen && (
                  <div className="contact-menu" role="menu">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => copyEmail()}
                    >
                      {copied ? t.copied : language === "en" ? "Email (copy)" : "Email (salin)"}
                    </button>
                    <a
                      role="menuitem"
                      href={WHATSAPP}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setContactOpen(false)}
                    >
                      WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="contact-line reveal" style={delay(5)}>
              <span>
                <Icon name="pin" /> Bandung, Indonesia
              </span>
              <a href={`mailto:${EMAIL}`}>
                <Icon name="mail" /> {EMAIL}
              </a>
            </div>
          </div>

          <div className="hero-visual reveal" style={delay(2)}>
            <div className="portrait-card tilt" onMouseMove={tiltMove} onMouseLeave={tiltLeave}>
              <img className="portrait-photo" src={profilePhoto} alt="Potret Rafi Muhammad Arif" />
              <div className="portrait-grid" />
            </div>
            <span className="float-chip c1">Next.js</span>
            <span className="float-chip c2">Flutter</span>
            <span className="float-chip c3">Figma</span>
            <div className="hero-stamp">
              <span>{t.based}</span>
              <strong>BDG</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="fx projects-section" id="projects" onMouseMove={pointer}>
        <SectionBg variant="a" />
        <div className="section-shell">
          <div className="section-heading reveal">
            <div>
              <span className="section-kicker">{t.projectsKicker}</span>
              <h2>{t.projectsTitle}</h2>
            </div>
            <p>{t.projectsSub}</p>
          </div>

          <div className="filters reveal" role="tablist" aria-label="Filter proyek">
            {filters.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={filter === f.key}
                className={filter === f.key ? "on" : ""}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {shown.map((p, i) => (
              <article
                className="project-card spot reveal"
                key={p.id}
                style={delay(i)}
                role="button"
                tabIndex={0}
                aria-label={`${p.title[language]} — ${t.details}`}
                onMouseMove={pointer}
                onClick={() => setOpenId(p.id)}
                onKeyDown={(e: ReactKeyboardEvent<HTMLElement>) => {
                  if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setOpenId(p.id);
                  }
                }}
              >
                <div className="project-visual">
                  <ProjectVisual id={p.id} />
                  <span className="project-number">0{projects.indexOf(p) + 1}</span>
                </div>
                <div className="project-content">
                  <span className="card-label">{p.label[language]}</span>
                  <h3>{p.title[language]}</h3>
                  <p>{p.desc[language]}</p>
                  <div className="tags">
                    {p.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {p.live && (
                      <div className="demo-cell">
                        <a
                          className="pill-link solid"
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {p.liveLabel?.[language] ?? t.live} <Icon name="external" />
                        </a>
                        {p.liveOffline && (
                          <span className="demo-offline">
                            {language === "en" ? "Demo is currently offline" : "Demo sedang offline"}
                          </span>
                        )}
                      </div>
                    )}
                    {p.code && (
                      <a
                        className="pill-link"
                        href={p.code}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {t.code} <Icon name="external" />
                      </a>
                    )}
                    <span className="more">
                      {t.details} <Icon name="arrow" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fx skills-section" id="skills" onMouseMove={pointer}>
        <SectionBg variant="b" />
        <div className="section-shell">
          <div className="section-heading reveal">
            <div>
              <span className="section-kicker">{t.toolboxKicker}</span>
              <h2>{t.toolboxTitle}</h2>
            </div>
            <p>{t.toolboxSub}</p>
          </div>
        </div>

        <div className="marquee reveal" aria-label="Tech stack">
          <div className="marquee-track">
            {marquee.map((item, i) => (
              <span key={`${item}-${i}`} aria-hidden={i >= techStack.length}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="section-shell">
          <div className="stats">
            {[
              { n: projects.length, label: t.statProjects },
              { n: techStack.length, label: t.statTech },
              { n: CERTIFICATES, label: t.statCerts },
              { n: timeline.length, label: t.statExp },
            ].map((s, i) => (
              <div className="stat reveal" key={s.label} style={delay(i)}>
                <strong>
                  <Counter to={s.n} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fx experience-section" id="experience" onMouseMove={pointer}>
        <SectionBg variant="c" />
        <div className="section-shell">
          <div className="section-heading light-heading reveal">
            <div>
              <span className="section-kicker">{t.journey}</span>
              <h2>{t.journeyTitle}</h2>
            </div>
            <p>{t.journeySub}</p>
          </div>

          <div className="timeline">
            {timeline.map(({ title, en, role, date }, index) => (
              <article
                className="timeline-item spot reveal"
                key={`${title}-${date}`}
                style={delay(index)}
                onMouseMove={pointer}
              >
                <span className="timeline-index">0{index + 1}</span>
                <div>
                  <h3>{language === "id" ? title : en}</h3>
                  <p>{role}</p>
                </div>
                <time>{date}</time>
              </article>
            ))}
          </div>

          <div className="now-block reveal" id="now">
            <div className="now-head">
              <span className="card-label">{t.now}</span>
              <h3>{t.nowTitle}</h3>
              <p>{t.nowDesc}</p>
            </div>
            <div className="now-grid">
              {t.nowItems.map((item, i) => (
                <div className="now-item" key={item.title}>
                  <span className="now-index">0{i + 1}</span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fx contact-section" id="contact" onMouseMove={pointer}>
        <SectionBg variant="a" />
        <div className="section-shell">
          <span className="section-kicker reveal">{t.contactKicker}</span>
          <h2 className="reveal" style={delay(1)}>
            {t.contactTitle}
            <br />
            <span className="grad">{t.contactLine}</span>
          </h2>
          <div className="contact-actions reveal" style={delay(2)}>
            <a className="contact-email" href={`mailto:${EMAIL}`}>
              {EMAIL} <Icon name="arrow" />
            </a>
            <button className="copy-button" onClick={copyEmail}>
              <Icon name="copy" /> {copied ? t.copied : t.copyEmail}
            </button>
          </div>
          <div className="cv-actions reveal" style={delay(3)}>
            <a className="primary-button" href={cvFile("UIUX", language)} download>
              {t.cvUiux}
            </a>
            <a className="primary-button cv-alt" href={cvFile("Fullstack", language)} download>
              {t.cvFullstack}
            </a>
          </div>
          <p className="cv-other reveal" style={delay(3)}>
            {t.cvOther}{" "}
            <a href={cvFile("UIUX", language === "en" ? "id" : "en")} download>
              UI/UX
            </a>
            {" · "}
            <a href={cvFile("Fullstack", language === "en" ? "id" : "en")} download>
              Fullstack
            </a>
          </p>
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

      {opened && <ProjectModal project={opened} language={language} onClose={closeModal} />}
    </main>
  );
}

export default App;

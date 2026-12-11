export type Category = "web" | "mobile" | "other";

export const profile = {
  name: "Muhammad Fahri Rijal",
  firstName: "Muhammad",
  lastName: "Fahri Rijal",
  brand: "Fahri",
  eyebrow: "Mahasiswa Teknologi Informasi, UIN Salatiga",
  role: "Cyber Security & Digital Forensics Enthusiast.",
  description:
    "Berfokus pada keamanan sistem dan digital forensics, dengan pengalaman di bidang jaringan, IT, development, serta troubleshooting.",
  email: "fahridevv@gmail.com",
  github: "https://github.com/fahrijal07",
  linkedin: "https://linkedin.com/in/fahririjal",
  cv: "/assets/CV-Muhammad-Fahri-Rijal.pdf",
  /** ("/assets/foto-profil.jpg") */
  photo: null as string | null,
};

export const navItems = [
  { id: "top", label: "Beranda", icon: "home", mobileOnly: true },
  { id: "skill", label: "Skill", icon: "sparkles", mobileOnly: false },
  { id: "proyek", label: "Proyek", icon: "grid", mobileOnly: false },
  { id: "pengalaman", label: "Pengalaman", icon: "briefcase", mobileOnly: false },
  { id: "kontak", label: "Kontak", icon: "mail", mobileOnly: false },
] as const;

export type Skill = {
  label: string;
  icon: { type: "svg"; name: string } | { type: "devicon"; className: string };
};

export const skills: Skill[] = [
  { label: "Networking", icon: { type: "svg", name: "network" } },
  { label: "Troubleshooting", icon: { type: "svg", name: "wrench" } },
  { label: "Cybersecurity", icon: { type: "svg", name: "shield" } },
  { label: "Development", icon: { type: "svg", name: "code" } },
  { label: "Operating System", icon: { type: "svg", name: "monitor" } },
  { label: "Design", icon: { type: "svg", name: "palette" } },
  { label: "HTML", icon: { type: "devicon", className: "devicon-html5-plain" } },
  { label: "CSS", icon: { type: "devicon", className: "devicon-css3-plain" } },
  { label: "JavaScript", icon: { type: "devicon", className: "devicon-javascript-plain" } },
  { label: "TypeScript", icon: { type: "devicon", className: "devicon-typescript-plain" } },
  { label: "Java", icon: { type: "devicon", className: "devicon-java-plain" } },
  { label: "PHP", icon: { type: "devicon", className: "devicon-php-plain" } },
  { label: "Python", icon: { type: "devicon", className: "devicon-python-plain" } },
  { label: "C", icon: { type: "devicon", className: "devicon-c-plain" } },
  { label: "C#", icon: { type: "devicon", className: "devicon-csharp-plain" } },
  { label: "C++", icon: { type: "devicon", className: "devicon-cplusplus-plain" } },
  { label: "Kotlin", icon: { type: "devicon", className: "devicon-kotlin-plain" } },
  { label: "Dart", icon: { type: "devicon", className: "devicon-dart-plain" } },
];

export const projectFilters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "other", label: "Lainnya" },
];

export const categoryLabel: Record<Category, string> = {
  web: "Web",
  mobile: "Mobile",
  other: "Lainnya",
};

export type Project = {
  title: string;
  description: string;
  category: Category;
  image: string;
  tech: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Astaguna",
    description:
      "Website katering makanan lengkap dengan menu, pemesanan, untuk membantu operasional harian.",
    category: "web",
    image: "/assets/projects/astaguna.jpeg",
    tech: ["php", "JavaScript", "MySQL"],
    links: [
      { label: "Demo", href: "https://github.com/fahrijal07/astaguna.git" },
      { label: "Kode sumber", href: "https://github.com/fahrijal07/astaguna.git" },
    ],
  },
  {
    title: "Pengingat Tugas",
    description:
      "Aplikasi web untuk mencatat dan mengingatkan tenggat tugas, dilengkapi notifikasi dan penanda prioritas.",
    category: "web",
    image: "/assets/projects/pengingat-tugas.jpeg",
    tech: ["Laravel", "MySQL"],
    links: [
      { label: "Demo", href: "https://github.com/fahrijal07/pengingat_tugas.git" },
      { label: "Kode sumber", href: "https://github.com/fahrijal07/pengingat_tugas.git" },
    ],
  },
  {
    title: "Monify",
    description:
      "Aplikasi pengelola keuangan pribadi untuk mencatat pemasukan, pengeluaran, tabungan, dan melihat ringkasan keuangan bulanan.",
    category: "mobile",
    image: "/assets/projects/monify.jpeg",
    tech: ["Flutter", "SQLite"],
    links: [
      { label: "Demo", href: "https://github.com/fahrijal07/Money-Manager.git" },
      { label: "Kode sumber", href: "https://github.com/fahrijal07/Money-Manager.git" },
    ],
  },
  {
    title: "ADEBI",
    description:
      "Aplikasi deteksi bahasa isyarat untuk membantu komunikasi, mengenali gestur tangan secara real-time lewat kamera.",
    category: "mobile",
    image: "/assets/projects/adebi.jpeg",
    tech: ["Flutter", "TensorFlow Lite"],
    links: [
      { label: "Demo", href: "https://github.com/fahrijal07/adebi.git" },
      { label: "Kode sumber", href: "https://github.com/fahrijal07/adebi.git" },
    ],
  },
  {
    title: "Redesain KAI Access",
    description:
      "Rancangan ulang antarmuka aplikasi KAI Access dengan fokus pada kemudahan alur pemesanan tiket dan navigasi yang lebih intuitif.",
    category: "other",
    image: "/assets/projects/kai-access.jpeg",
    tech: ["Figma", "Flutter"],
    links: [{ label: "Lihat desain", href: "https://github.com/fahrijal07/KAI-Clone.git" }],
  },
];

export const experiences = [
  {
    date: "2026 — Sekarang",
    title: "Ahli IT — Restoran Siap Saji",
    text: "Melakukan monitoring dan pengelolaan keamanan sistem serta infrastruktur IT.",
  },
  {
    date: "2023",
    title: "Team Support — Startup Borneo",
    text: "Mendukung instalasi dan pengembangan infrastruktur jaringan pada perusahaan dan instansi.",
  },
  {
    date: "2022",
    title: "Teknisi Jaringan — PT Media Cepat Indonesia",
    text: "Melaksanakan instalasi, konfigurasi, pemeliharaan, dan troubleshooting jaringan.",
  },
];

import type { ComponentType } from "react";
import {
  Activity,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  Mail,
  Map,
  type LucideIcon,
} from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/shared/brand-icons";

export type NavItem = {
  label: string;
  href: string;
};

export type Social = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export type Stat = {
  label: string;
  value: number;
  suffix: string;
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  tags: string[];
  year: string;
  role: string;
  icon: LucideIcon;
  highlights: string[];
  demo: string;
  repo: string;
};

export const profile = {
  name: "Raka Pratama",
  initials: "RP",
  role: "Frontend Developer & UI Engineer",
  headline: "Membangun Antarmuka Web Modern & Interaktif",
  bio: [
    "Saya seorang frontend developer yang berfokus pada pembangunan antarmuka web yang cepat, aksesibel, dan menyenangkan digunakan. Keseharian saya berkutat dengan Next.js, TypeScript, dan Tailwind CSS.",
    "Saya percaya detail kecil menentukan kualitas produk: transisi yang halus, hierarki tipografi yang jelas, serta komponen yang konsisten di seluruh halaman.",
  ],
  location: "Bandung, Indonesia",
  email: "raka.pratama@example.com",
  availability: "Terbuka untuk proyek freelance",
  resumeUrl: "#",
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "#home" },
  { label: "Proyek", href: "#projects" },
  { label: "Tentang", href: "#about" },
  { label: "Kontak", href: "#contact" },
];

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/example", icon: GitHubIcon },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/example",
    icon: LinkedInIcon,
  },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

export const stats: Stat[] = [
  { label: "Tahun Pengalaman", value: 3, suffix: "+" },
  { label: "Proyek Selesai", value: 24, suffix: "" },
  { label: "Teknologi Dikuasai", value: 18, suffix: "" },
  { label: "Sertifikasi", value: 6, suffix: "" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: Code2,
    items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Motion"],
  },
  {
    title: "UI & Design",
    icon: Layers,
    items: [
      "shadcn/ui",
      "Aceternity UI",
      "Design System",
      "Figma",
      "Accessibility",
    ],
  },
  {
    title: "Backend & Tools",
    icon: Cpu,
    items: ["Node.js", "Prisma", "MySQL", "Git", "Vercel"],
  },
];

export const techMarquee = [
  "Next.js 16",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Motion",
  "Lucide React",
  "React 19",
  "Node.js",
  "Prisma",
  "Figma",
];

export const projectFilters = [
  "Semua",
  "Next.js",
  "TypeScript",
  "UI/UX",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    slug: "sistem-informasi-akademik",
    title: "Sistem Informasi Akademik",
    description:
      "Aplikasi pengelolaan data mahasiswa dan jadwal kuliah berbasis Next.js 16 & MySQL.",
    longDescription:
      "Platform akademik untuk mengelola data mahasiswa, dosen, mata kuliah, dan jadwal perkuliahan. Dibangun dengan App Router, server actions, serta validasi formulir berlapis.",
    tech: ["Next.js 16", "Prisma", "MySQL", "Tailwind"],
    tags: ["Next.js", "TypeScript"],
    year: "2025",
    role: "Fullstack Developer",
    icon: Layers,
    highlights: [
      "Autentikasi berbasis peran untuk admin, dosen, dan mahasiswa.",
      "Tabel data dengan pencarian, filter angkatan, dan paginasi server.",
      "Ekspor jadwal kuliah ke format PDF dan Excel.",
    ],
    demo: "https://example.com",
    repo: "https://github.com/example",
  },
  {
    slug: "ai-code-review-assistant",
    title: "AI Code Review Assistant",
    description:
      "Otomatisasi peninjauan pull request GitHub menggunakan model bahasa modern.",
    longDescription:
      "Aplikasi yang terhubung ke GitHub App untuk merangkum perubahan pada pull request, memberi catatan kualitas kode, dan menyorot potensi bug langsung di komentar review.",
    tech: ["TypeScript", "OpenAI API", "Tailwind"],
    tags: ["TypeScript", "Next.js"],
    year: "2025",
    role: "Frontend & Integrasi",
    icon: Cpu,
    highlights: [
      "Streaming respons model bahasa ke antarmuka tanpa flicker.",
      "Antrean review dengan status realtime dan riwayat aktivitas.",
      "Ringkasan diff per file dengan penanda baris yang disorot.",
    ],
    demo: "https://example.com",
    repo: "https://github.com/example",
  },
  {
    slug: "portal-umkm",
    title: "Portal UMKM & Katalog Digital",
    description:
      "Website etalase produk lokal responsif dengan desain antarmuka modern.",
    longDescription:
      "Katalog digital untuk pelaku UMKM yang ingin menampilkan produk, cerita brand, dan kanal pemesanan dalam satu halaman ringan yang ramah mobile.",
    tech: ["shadcn/ui", "Motion", "Lucide", "Next.js"],
    tags: ["UI/UX", "Next.js"],
    year: "2024",
    role: "UI Engineer",
    icon: Code2,
    highlights: [
      "Kartu produk dengan animasi hover dan galeri foto.",
      "Filter kategori yang langsung memperbarui URL.",
      "Skor Lighthouse 98 untuk performa dan aksesibilitas.",
    ],
    demo: "https://example.com",
    repo: "https://github.com/example",
  },
  {
    slug: "nusantara-travel-planner",
    title: "Nusantara Travel Planner",
    description:
      "Perencana perjalanan interaktif dengan peta destinasi dan itinerary otomatis.",
    longDescription:
      "Aplikasi untuk menyusun rencana perjalanan di Indonesia: pilih destinasi pada peta, atur urutan kunjungan, lalu bagikan itinerary melalui tautan publik.",
    tech: ["Next.js", "Mapbox", "Motion"],
    tags: ["UI/UX", "Next.js"],
    year: "2024",
    role: "Frontend Developer",
    icon: Map,
    highlights: [
      "Peta interaktif dengan marker kustom dan klaster destinasi.",
      "Drag-and-drop urutan itinerary dengan animasi layout.",
      "Mode gelap otomatis mengikuti preferensi sistem.",
    ],
    demo: "https://example.com",
    repo: "https://github.com/example",
  },
  {
    slug: "fintrack-dashboard",
    title: "FinTrack — Finance Dashboard",
    description:
      "Dasbor keuangan pribadi dengan grafik arus kas dan target tabungan.",
    longDescription:
      "Dasbor untuk memantau pemasukan, pengeluaran, dan target tabungan. Data disajikan lewat grafik ringkas dengan ringkasan bulanan yang mudah dipindai.",
    tech: ["React", "TypeScript", "Supabase"],
    tags: ["TypeScript", "UI/UX"],
    year: "2024",
    role: "Frontend Developer",
    icon: Activity,
    highlights: [
      "Grafik arus kas dengan rentang waktu yang dapat dipilih.",
      "Kategori pengeluaran dengan progres anggaran per bulan.",
      "Sinkronisasi realtime antar perangkat via Supabase.",
    ],
    demo: "https://example.com",
    repo: "https://github.com/example",
  },
  {
    slug: "devnotes",
    title: "DevNotes Knowledge Base",
    description:
      "Basis pengetahuan pribadi berbasis Markdown dengan pencarian instan.",
    longDescription:
      "Catatan teknis pribadi yang dihasilkan secara statis dari file MDX, lengkap dengan daftar isi otomatis, pencarian sisi klien, dan penyorotan kode.",
    tech: ["Next.js", "MDX", "Tailwind"],
    tags: ["Next.js", "UI/UX"],
    year: "2023",
    role: "Solo Developer",
    icon: BookOpen,
    highlights: [
      "Pencarian sisi klien di seluruh catatan tanpa server.",
      "Daftar isi yang menyorot bagian aktif saat scroll.",
      "Penyorotan sintaks dengan tema gelap yang konsisten.",
    ],
    demo: "https://example.com",
    repo: "https://github.com/example",
  },
];

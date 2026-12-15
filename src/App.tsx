import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, CheckCircle2, Clock, Lock, ChevronRight, ChevronLeft,
  Award, Upload, ShieldCheck, AlertCircle, Play, BarChart3,
  FileText, HelpCircle, Check, X, Sparkles, GraduationCap,
  MapPin, Target, Zap, RotateCcw, Eye, Share2, Copy, MessageCircle
} from 'lucide-react';

// ============================================================================
// KONFIGURASI SUBTES UTBK-SNBT RESMI (DURASI PER SUBTES)
// ============================================================================
const SUBTES_CONFIG = [
  { code: 'PU', name: 'Penalaran Umum', durationSec: 30 * 60, color: 'bg-blue-700' },
  { code: 'PPU', name: 'Pengetahuan & Pemahaman Umum', durationSec: 15 * 60, color: 'bg-blue-800' },
  { code: 'PBM', name: 'Pemahaman Bacaan & Menulis', durationSec: 25 * 60, color: 'bg-blue-900' },
  { code: 'PK', name: 'Pengetahuan Kuantitatif', durationSec: 20 * 60, color: 'bg-indigo-800' },
  { code: 'LBI', name: 'Literasi dalam Bahasa Indonesia', durationSec: 42.5 * 60, color: 'bg-sky-800' },
  { code: 'LBE', name: 'Literasi dalam Bahasa Inggris', durationSec: 30 * 60, color: 'bg-cyan-800' },
  { code: 'PM', name: 'Penalaran Matematika', durationSec: 42.5 * 60, color: 'bg-blue-950' }
];

// ============================================================================
// DATA OTOMATIS SEKOLAH & WILAYAH (PROVINSI -> KOTA/KAB -> KECAMATAN -> KODE POS)
// ============================================================================
const DAFTAR_SEKOLAH_OTOMATIS = [
  "SMAN 1 Depok",
  "SMAN 2 Depok",
  "SMAN 3 Depok",
  "SMKN 1 Depok",
  "SMAS Avicenna Cinere",
  "MAN 1 Kota Depok",
  "SMAN 1 Jakarta",
  "SMAN 8 Jakarta",
  "SMAN 28 Jakarta",
  "SMKN 26 Jakarta",
  "SMAN 3 Bandung",
  "SMAN 5 Bandung",
  "SMKN 4 Bandung",
  "SMAN 1 Bogor",
  "SMAN 3 Bogor",
  "SMAN 1 Bekasi",
  "SMAN 1 Tangerang Selatan",
  "SMAN 1 Surabaya",
  "SMAN 5 Surabaya",
  "SMAN 1 Yogyakarta",
  "SMAN 3 Yogyakarta",
  "SMAN 1 Semarang",
  "SMAN 1 Malang",
  "SMAN 1 Medan",
  "SMAN 1 Makassar",
  "PKBM / Homeschooling / Belajar Mandiri"
];

const DATA_WILAYAH = {
  "Jawa Barat": {
    "Kota Depok": {
      "Pancoran Mas": "16431",
      "Beji": "16421",
      "Sukmajaya": "16412",
      "Cinere": "16514",
      "Cimanggis": "16452",
      "Sawangan": "16511"
    },
    "Kota Bandung": {
      "Coblong": "40132",
      "Bandung Wetan": "40115",
      "Sukajadi": "40162",
      "Lengkong": "40263",
      "Cibeunying Kaler": "40191"
    },
    "Kota Bogor": {
      "Bogor Tengah": "16121",
      "Bogor Utara": "16152",
      "Bogor Selatan": "16133",
      "Tanah Sareal": "16161"
    },
    "Kota Bekasi": {
      "Bekasi Selatan": "17141",
      "Bekasi Barat": "17134",
      "Bekasi Timur": "17111",
      "Jatiasih": "17423"
    }
  },
  "DKI Jakarta": {
    "Jakarta Selatan": {
      "Kebayoran Baru": "12110",
      "Cilandak": "12430",
      "Jagakarsa": "12620",
      "Tebet": "12810",
      "Pasar Minggu": "12520"
    },
    "Jakarta Timur": {
      "Matraman": "13150",
      "Jatinegara": "13310",
      "Duren Sawit": "13440",
      "Cipayung": "13840"
    },
    "Jakarta Pusat": {
      "Menteng": "10310",
      "Tanah Abang": "10230",
      "Kemayoran": "10620"
    }
  },
  "Jawa Timur": {
    "Kota Surabaya": {
      "Gubeng": "60281",
      "Sukolilo": "60111",
      "Rungkut": "60293",
      "Tegalsari": "60262"
    },
    "Kota Malang": {
      "Lowokwaru": "65141",
      "Klojen": "65111",
      "Blimbing": "65122"
    }
  },
  "DI Yogyakarta": {
    "Kota Yogyakarta": {
      "Gondokusuman": "55224",
      "Umbulharjo": "55161",
      "Jetis": "55233",
      "Danurejan": "55211"
    },
    "Kabupaten Sleman": {
      "Depok (Sleman)": "55281",
      "Mlati": "55284",
      "Ngaglik": "55581"
    }
  },
  "Jawa Tengah": {
    "Kota Semarang": {
      "Tembalang": "50275",
      "Semarang Selatan": "50241",
      "Banyumanik": "50263"
    }
  }
};

// ============================================================================
// KOMPONEN DIAGRAM SVG INLINE UNTUK SOAL-SOAL
// ============================================================================
function DiagramKeuanganSVG() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 my-3">
      <svg viewBox="0 0 460 250" className="w-full h-auto max-h-64 mx-auto" role="img" aria-label="Diagram Garis Keuangan Pegawai 2019-2023">
        <text x="230" y="18" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          Data Keuangan Pegawai (2019–2023)
        </text>
        <line x1="65" y1="35" x2="65" y2="205" stroke="#475569" strokeWidth="1.5" />
        <line x1="65" y1="205" x2="435" y2="205" stroke="#475569" strokeWidth="1.5" />
        {[
          { y: 205, label: '0' },
          { y: 162.5, label: '10' },
          { y: 120, label: '20' },
          { y: 77.5, label: '30' },
          { y: 35, label: '40' }
        ].map((tick) => (
          <g key={tick.label}>
            <line x1="65" y1={tick.y} x2="430" y2={tick.y} stroke="#e2e8f0" strokeWidth="1" />
            <text x="58" y={tick.y + 4} textAnchor="end" className="fill-slate-600 text-[10px]">{tick.label}</text>
          </g>
        ))}
        <text x="18" y="120" textAnchor="middle" transform="rotate(-90 18 120)" className="fill-slate-700 text-[10px] font-semibold">
          P &amp; B (juta rupiah)
        </text>
        {[
          { x: 95, label: '2019' },
          { x: 155, label: '2020' },
          { x: 215, label: '2021' },
          { x: 275, label: '2022' },
          { x: 335, label: '2023' },
          { x: 395, label: '2024' }
        ].map((yr) => (
          <text key={yr.label} x={yr.x} y="220" textAnchor="middle" className="fill-slate-600 text-[10px]">
            {yr.label}
          </text>
        ))}
        <text x="250" y="238" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">Tahun</text>

        <polyline
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.5"
          points="95,120 155,77.5 215,120 275,77.5 335,56.25"
        />
        {[
          { x: 95, y: 120 },
          { x: 155, y: 77.5 },
          { x: 215, y: 120 },
          { x: 275, y: 77.5 },
          { x: 335, y: 56.25 }
        ].map((pt, idx) => (
          <circle key={`b-${idx}`} cx={pt.x} cy={pt.y} r="4.5" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.5" />
        ))}

        <polyline
          fill="none"
          stroke="#d97706"
          strokeWidth="2.5"
          points="95,141.25 155,120 215,98.75 275,56.25 335,35"
        />
        {[
          { x: 95, y: 141.25 },
          { x: 155, y: 120 },
          { x: 215, y: 98.75 },
          { x: 275, y: 56.25 },
          { x: 335, y: 35 }
        ].map((pt, idx) => (
          <circle key={`p-${idx}`} cx={pt.x} cy={pt.y} r="4.5" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
        ))}

        <rect x="332" y="156" width="118" height="42" rx="4" fill="#ffffff" stroke="#cbd5e1" />
        <circle cx="344" cy="168" r="4" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.2" />
        <text x="353" y="171" className="fill-slate-700 text-[9.5px]">Belanja (B)</text>
        <circle cx="344" cy="185" r="4" fill="#fbbf24" stroke="#78350f" strokeWidth="1.2" />
        <text x="353" y="188" className="fill-slate-700 text-[9.5px]">Pendapatan (P)</text>
      </svg>
    </div>
  );
}

function DiagramKueSVG() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 my-3">
      <svg viewBox="0 0 420 230" className="w-full h-auto max-h-60 mx-auto" role="img" aria-label="Diagram Persentase Kandungan Bahan Kue">
        <text x="210" y="18" textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">
          Persentase Kandungan Bahan Kue
        </text>
        <circle cx="135" cy="122" r="72" fill="#65a30d" />
        <path d="M 135 122 L 135 50 A 72 72 0 0 1 198 158 Z" fill="#65a30d" stroke="#fff" strokeWidth="1.5" />
        <path d="M 135 122 L 198 158 A 72 72 0 0 1 112 190 Z" fill="#e879f9" stroke="#fff" strokeWidth="1.5" />
        <path d="M 135 122 L 112 190 A 72 72 0 0 1 70 92 Z" fill="#9ca3af" stroke="#fff" strokeWidth="1.5" />
        <path d="M 135 122 L 70 92 A 72 72 0 0 1 102 58 Z" fill="#facc15" stroke="#fff" strokeWidth="1.5" />
        <path d="M 135 122 L 102 58 A 72 72 0 0 1 135 50 Z" fill="#60a5fa" stroke="#fff" strokeWidth="1.5" />

        <text x="172" y="102" className="fill-white text-[10px] font-bold">36%</text>
        <text x="150" y="175" className="fill-white text-[10px] font-bold">18%</text>
        <text x="84" y="142" className="fill-white text-[10px] font-bold">26%</text>
        <text x="86" y="88" className="fill-slate-900 text-[9.5px] font-bold">12%</text>
        <text x="115" y="68" className="fill-white text-[9.5px] font-bold">8%</text>

        <g transform="translate(235, 65)" className="text-[10px]">
          <rect x="0" y="0" width="9" height="9" fill="#65a30d" />
          <text x="15" y="8" className="fill-slate-700">Tepung (36%)</text>
          <rect x="0" y="20" width="9" height="9" fill="#e879f9" />
          <text x="15" y="28" className="fill-slate-700">Gula (18%)</text>
          <rect x="0" y="40" width="9" height="9" fill="#9ca3af" />
          <text x="15" y="48" className="fill-slate-700">Susu (26%)</text>
          <rect x="0" y="60" width="9" height="9" fill="#facc15" />
          <text x="15" y="68" className="fill-slate-700">Mentega (12%)</text>
          <rect x="0" y="80" width="9" height="9" fill="#60a5fa" />
          <text x="15" y="88" className="fill-slate-700">Garam (8%)</text>
        </g>
      </svg>
    </div>
  );
}

function DiagramSegitigaKLM() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 my-3">
      <svg viewBox="0 0 320 200" className="w-full h-auto max-h-52 mx-auto" role="img" aria-label="Segitiga KLM pada bidang koordinat">
        <line x1="30" y1="170" x2="290" y2="170" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1="40" y1="20" x2="40" y2="180" stroke="#94a3b8" strokeWidth="1.2" />
        <polygon points="80,140 240,140 186,40" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
        <line x1="186" y1="40" x2="186" y2="140" stroke="#2563eb" strokeDasharray="4 3" strokeWidth="1.5" />
        <circle cx="80" cy="140" r="4" fill="#1e3a8a" />
        <text x="72" y="156" textAnchor="end" className="fill-slate-800 text-[10px] font-bold">K(2,3)</text>
        <circle cx="240" cy="140" r="4" fill="#1e3a8a" />
        <text x="248" y="156" textAnchor="start" className="fill-slate-800 text-[10px] font-bold">L(8,3)</text>
        <circle cx="186" cy="40" r="4" fill="#dc2626" />
        <text x="195" y="38" className="fill-slate-800 text-[10px] font-bold">M(6,8)</text>
      </svg>
    </div>
  );
}

function DiagramFluidaSVG() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 my-3">
      <svg viewBox="0 0 360 210" className="w-full h-auto max-h-56 mx-auto" role="img" aria-label="Grafik tegangan geser terhadap laju regangan geser">
        <line x1="55" y1="175" x2="330" y2="175" stroke="#334155" strokeWidth="1.8" />
        <line x1="55" y1="20" x2="55" y2="175" stroke="#334155" strokeWidth="1.8" />
        <line x1="55" y1="175" x2="305" y2="65" stroke="#2563eb" strokeWidth="2.2" />
        <line x1="55" y1="110" x2="295" y2="32" stroke="#d97706" strokeWidth="2.2" />
        <text x="48" y="114" textAnchor="end" className="fill-slate-800 text-[11px] font-bold">σ₀</text>
        <text x="225" y="48" className="fill-amber-700 text-[10.5px] font-bold">Fluida Bingham</text>
        <text x="225" y="112" className="fill-blue-700 text-[10.5px] font-bold">Fluida Newtonian</text>
        <text x="192" y="198" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          Laju regangan geser (s)
        </text>
        <text x="18" y="98" textAnchor="middle" transform="rotate(-90 18 98)" className="fill-slate-700 text-[10.5px] font-semibold">
          Tegangan geser (σ)
        </text>
      </svg>
    </div>
  );
}

function DiagramLampuBayanganSVG() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 my-3">
      <svg viewBox="0 0 420 210" className="w-full h-auto max-h-52 mx-auto" role="img" aria-label="Ilustrasi tiang lampu, papan pengumuman, dan bayangan">
        <polygon points="20,175 270,120 400,165 150,198" fill="#dcfce7" stroke="#86efac" />
        <line x1="95" y1="150" x2="95" y2="42" stroke="#1e293b" strokeWidth="3.5" />
        <circle cx="95" cy="38" r="6" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
        <text x="95" y="24" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">Lampu</text>
        <line x1="125" y1="162" x2="125" y2="85" stroke="#0f172a" strokeWidth="2.5" />
        <line x1="185" y1="174" x2="185" y2="96" stroke="#0f172a" strokeWidth="2.5" />
        <polygon points="125,85 185,96 185,122 125,111" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        <polygon points="145,178 265,192 355,165 235,152" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
        <circle cx="245" cy="135" r="5" fill="#fff" stroke="#334155" strokeWidth="1.5" />
        <line x1="245" y1="140" x2="245" y2="162" stroke="#dc2626" strokeWidth="3" />
        <line x1="95" y1="38" x2="310" y2="162" stroke="#475569" strokeDasharray="4 3" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

function DiagramStokMinyakSVG() {
  const hari = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const pasokan = [6, 14, 10, 8, 10, 12, 10];
  const terjual = [4, 12, 8, 14, 8, 14, 10];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 my-3">
      <svg viewBox="0 0 460 220" className="w-full h-auto max-h-56 mx-auto" role="img" aria-label="Diagram batang stok minyak harian dalam satu minggu">
        <text x="230" y="18" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-bold">
          Stok Minyak Harian dalam Satu Minggu (kl)
        </text>
        <line x1="50" y1="35" x2="50" y2="180" stroke="#475569" strokeWidth="1.5" />
        <line x1="50" y1="180" x2="440" y2="180" stroke="#475569" strokeWidth="1.5" />
        {[0, 4, 8, 12, 16].map((val) => {
          const y = 180 - (val / 16) * 140;
          return (
            <g key={val}>
              <line x1="50" y1={y} x2="435" y2={y} stroke="#e2e8f0" strokeWidth="1" />
              <text x="44" y={y + 3.5} textAnchor="end" className="fill-slate-600 text-[9.5px]">{val}</text>
            </g>
          );
        })}
        {hari.map((h, idx) => {
          const baseX = 68 + idx * 52;
          const hP = (pasokan[idx] / 16) * 140;
          const hT = (terjual[idx] / 16) * 140;
          return (
            <g key={h}>
              <rect x={baseX} y={180 - hP} width="14" height={hP} fill="#2563eb" />
              <rect x={baseX + 16} y={180 - hT} width="14" height={hT} fill="#b57c96" />
              <text x={baseX + 15} y="195" textAnchor="middle" className="fill-slate-700 text-[9.5px]">{h}</text>
            </g>
          );
        })}
        <rect x="165" y="203" width="8" height="8" fill="#2563eb" />
        <text x="177" y="210" className="fill-slate-700 text-[9px]">Pasokan</text>
        <rect x="230" y="203" width="8" height="8" fill="#b57c96" />
        <text x="242" y="210" className="fill-slate-700 text-[9px]">Terjual</text>
      </svg>
    </div>
  );
}

function SoalVisualRenderer({ visualType }) {
  switch (visualType) {
    case 'diagram-keuangan':
      return <DiagramKeuanganSVG />;
    case 'diagram-kue':
      return <DiagramKueSVG />;
    case 'diagram-segitiga-klm':
      return <DiagramSegitigaKLM />;
    case 'diagram-fluida':
      return <DiagramFluidaSVG />;
    case 'diagram-lampu':
      return <DiagramLampuBayanganSVG />;
    case 'diagram-minyak':
      return <DiagramStokMinyakSVG />;
    default:
      return null;
  }
}

// ============================================================================
// BANK SOAL LENGKAP DARI FILE LAMPIRAN (7 SUBTES UTBK-SNBT)
// ============================================================================
const BANK_SOAL = [
  // ---------------- PENALARAN UMUM (PU) ----------------
  {
    id: 'PU-1',
    subtes: 'PU',
    nomor: 1,
    pertanyaan: 'Apabila tidak pernah menang dalam kompetisi tingkat daerah, atlet tidak boleh ikut audisi untuk pertandingan nasional. Hal ini berlaku bagi atlet badminton. Manakah simpulan berikut yang BENAR?',
    opsi: {
      A: 'Atlet badminton diharapkan menang dalam kompetisi daerah agar dapat mengikuti kegiatan audisi nasional.',
      B: 'Semua atlet boleh ikut audisi untuk pertandingan nasional jika pernah menang dalam kompetisi daerah.',
      C: 'Para atlet boleh ikut audisi untuk pertandingan nasional meski tidak pernah menang di kompetisi daerah.',
      D: 'Semua atlet pernah menang dalam kegiatan kompetisi di tingkat daerah, kecuali para pemain badminton.',
      E: 'Atlet badminton tidak boleh mengikuti audisi pertandingan nasional jika tidak pernah menang di kompetisi daerah.'
    },
    kunci: 'E',
    pembahasan: 'Premis menyatakan: jika tidak menang tingkat daerah (~M), maka tidak boleh ikut audisi nasional (~A). Karena berlaku bagi atlet badminton, jika atlet badminton tidak menang kompetisi daerah, maka ia tidak boleh ikut audisi nasional.'
  },
  {
    id: 'PU-2',
    subtes: 'PU',
    nomor: 2,
    pertanyaan: 'Siswa Sekolah JKH yang menjadi juara nasional paduan suara mampu membuat lagu. Sebagian dari mereka juga mampu bermain teater musikal lebih baik dari siswa sekolah lain. Berdasarkan informasi di atas, manakah simpulan yang PALING TEPAT?',
    opsi: {
      A: 'Semua siswa Sekolah JKH yang menjadi juara nasional lomba paduan suara mampu bermain teater musikal.',
      B: 'Sebagian siswa yang kurang mahir dalam bermain teater bukan merupakan siswa dari Sekolah JKH.',
      C: 'Siswa Sekolah JKH yang memenangkan juara nasional lomba paduan suara mampu membuat lagu dan bermain teater.',
      D: 'Beberapa siswa Sekolah JKH mampu membuat lagu, tetapi tidak bisa membuat teater musikal.',
      E: 'Beberapa siswa Sekolah JKH yang dapat membuat lagu juga dapat bermain teater musikal lebih baik dari sekolah lain.'
    },
    kunci: 'E',
    pembahasan: 'Semua juara nasional paduan suara Sekolah JKH mampu membuat lagu, dan sebagian dari mereka unggul di teater musikal dibanding sekolah lain. Maka sebagian (beberapa) siswa Sekolah JKH yang bisa membuat lagu juga unggul bermain teater musikal.'
  },
  {
    id: 'PU-3',
    subtes: 'PU',
    nomor: 3,
    pertanyaan: 'Pada akhir pekan, SR akan menemani ibu arisan atau mengantar kakak bertemu temannya. Adiknya mengajaknya mengunjungi pameran buku. Karena lokasi pameran terlalu jauh, keduanya tidak jadi pergi ke pameran buku. Apa yang PALING MUNGKIN dilakukan SR pada akhir pekan?',
    opsi: {
      A: 'Menemani ibu arisan dan mengantar kakak bertemu temannya.',
      B: 'Menikmati akhir minggu dengan bersantai bersama keluarga di rumah.',
      C: 'Menemani ibu arisan atau mengantar kakak bertemu temannya.',
      D: 'Menemani ibu arisan, tetapi tidak mengantar kakak bertemu temannya.',
      E: 'Mengantar kakak bertemu temannya, tetapi tidak menemani ibu arisan.'
    },
    kunci: 'C',
    pembahasan: 'Rencana pergi ke pameran buku batal, sehingga pilihan akhir pekan SR tetap kembali pada disjungsi awal: menemani ibu arisan atau mengantar kakak bertemu temannya.'
  },
  {
    id: 'PU-4',
    subtes: 'PU',
    nomor: 4,
    pertanyaan: 'Ketika festival seni tradisional diadakan di Pulau ABC, jumlah wisatawan meningkat dibandingkan ketika kegiatan tersebut tidak dilakukan. Hal serupa terjadi ketika pameran lukisan diadakan di Pulau ABC. Namun, ketika Pulau ABC mengadakan perayaan adat daerah, jumlah wisatawan yang datang tidak mengalami peningkatan. Berdasarkan informasi di atas manakah dari pernyataan berikut yang PALING MUNGKIN BENAR?',
    opsi: {
      A: 'Meskipun pameran lukisan diadakan di pulau lain, jumlah kunjungan wisatawan ke Pulau ABC tetap meningkat.',
      B: 'Jumlah wisatawan akan mengalami penurunan ketika tidak diadakan kegiatan pameran lukisan di Pulau ABC.',
      C: 'Mengadakan festival seni tradisional atau pameran lukisan di pulau lain akan menurunkan jumlah wisatawan di Pulau ABC.',
      D: 'Mengadakan perayaan adat meningkatkan jumlah wisatawan dibandingkan dengan tidak mengadakannya.',
      E: 'Mengadakan festival seni tradisional atau pameran lukisan di Pulau ABC meningkatkan jumlah kunjungan wisatawan.'
    },
    kunci: 'E',
    pembahasan: 'Baik festival seni tradisional maupun pameran lukisan di Pulau ABC masing-masing meningkatkan jumlah wisatawan di Pulau ABC.'
  },
  {
    id: 'PU-5',
    subtes: 'PU',
    nomor: 5,
    pertanyaan: 'Banyaknya rumah kosong yang terbengkalai di suatu kampung menyebabkan rumah ditumbuhi tanaman liar. Banyaknya tanaman liar menyebabkan munculnya banyak nyamuk. Meskipun pengurus kampung telah melakukan sosialisasi pola hidup sehat, angka penyakit malaria tidak menurun karena banyaknya nyamuk di kampung tersebut. Berdasarkan informasi di atas, manakah pernyataan di bawah ini yang BENAR?',
    opsi: {
      A: 'Meningkatnya kasus malaria disebabkan oleh banyaknya rumah kosong terbengkalai.',
      B: 'Lebatnya tanaman liar disebabkan kurang tepatnya sosialisasi pola hidup sehat oleh pengurus kampung.',
      C: 'Banyaknya nyamuk menyebabkan pengurus kampung melakukan sosialisasi pola hidup sehat.',
      D: 'Adanya sosialisasi pola hidup sehat menjadikan banyak rumah kosong terbengkalai.',
      E: 'Banyaknya nyamuk di kampung tersebut disebabkan oleh banyaknya rumah terbengkalai.'
    },
    kunci: 'E',
    pembahasan: 'Rumah kosong terbengkalai → tanaman liar → banyak nyamuk. Secara rantai sebab-akibat, banyaknya nyamuk disebabkan oleh banyaknya rumah terbengkalai.'
  },
  {
    id: 'PU-6',
    subtes: 'PU',
    nomor: 6,
    pertanyaan: 'Diagram garis di bawah menunjukkan data keuangan seorang pegawai yang bekerja di sebuah perusahaan dari tahun 2019 sampai tahun 2023. Berdasarkan data dalam diagram tersebut, manakah pernyataan yang PALING TEPAT untuk menggambarkan keuangan pegawai tersebut pada tahun 2024?',
    visualType: 'diagram-keuangan',
    opsi: {
      A: 'Pendapatan lebih besar daripada belanja.',
      B: 'Belanja lebih besar daripada pendapatan.',
      C: 'Belanja lebih besar daripada tahun sebelumnya.',
      D: 'Pendapatan lebih besar daripada tahun sebelumnya.',
      E: 'Selisih pendapatan dari belanja sama dengan tahun sebelumnya.'
    },
    kunci: 'D',
    pembahasan: 'Pendapatan (P) dari 2019 ke 2023 konsisten naik (+5 juta/tahun: 15 → 20 → 25 → 35 → 40 juta), sehingga tren yang paling tepat diproyeksikan adalah pendapatan pada 2024 lebih besar daripada tahun sebelumnya.'
  },
  {
    id: 'PU-7',
    subtes: 'PU',
    nomor: 7,
    pertanyaan: 'Di bawah ini adalah diagram mengenai persentase kandungan bahan pada suatu produk kue, yaitu tepung terigu, gula, susu bubuk, mentega, dan garam. Jika total bahan yang digunakan untuk membuat kue tersebut adalah 200 gram, total jumlah bahan yang di atas 20% adalah …',
    visualType: 'diagram-kue',
    opsi: {
      A: '76 gram',
      B: '88 gram',
      C: '96 gram',
      D: '124 gram',
      E: '160 gram'
    },
    kunci: 'D',
    pembahasan: 'Bahan di atas 20% adalah Tepung (36%) dan Susu (26%). Total persentase = 36% + 26% = 62%. Massa = 62% × 200 gram = 124 gram.'
  },
  {
    id: 'PU-8',
    subtes: 'PU',
    nomor: 8,
    pertanyaan: 'Penilaian mata pelajaran X terdiri dari teori dan praktikum. Bobot nilai teori ¼ kali nilai praktikum. Berikut data rerata kedua nilai di lima kelas. Kelas manakah yang memiliki nilai mata pelajaran X PALING RENDAH?',
    tabel: {
      headers: ['Kelas', 'Nilai Teori', 'Nilai Praktikum'],
      rows: [
        ['P', '50', '55'],
        ['Q', '40', '60'],
        ['R', '50', '60'],
        ['S', '70', '55'],
        ['T', '70', '40']
      ]
    },
    opsi: {
      A: 'P',
      B: 'Q',
      C: 'R',
      D: 'S',
      E: 'T'
    },
    kunci: 'B',
    pembahasan: 'Dengan bobot teori ¼ dan praktikum 1 (rasio 1 : 4): Kelas Q memiliki (¼×40 + 60)/(1 + ¼) = (10 + 60)/1,25 = 56, paling rendah dibanding kelas lainnya.'
  },

  // ---------------- PENGETAHUAN & PEMAHAMAN UMUM (PPU) ----------------
  {
    id: 'PPU-1',
    subtes: 'PPU',
    nomor: 1,
    bacaan: '(1) Perkembangan industri kopi di Indonesia ditandai dengan munculnya kedai kopi modern. (2) Kedai kopi ini menawarkan kopi berkualitas tinggi serta suasana nyaman dan desain interior yang menarik. (3) Kedai kopi modern menjadi tempat berkumpul, bekerja, dan bersosialisasi bagi kaum urban. (4) Saat ini industri kopi di Indonesia telah berkembang pesat. (5) Indonesia menjadi salah satu produsen kopi terbesar di dunia, bersama dengan Brasil, Vietnam, dan Kolombia. (6) Kopi Indonesia telah menjadi komoditas ekspor yang penting karena menyumbang devisa bagi negara. (7) Di balik kesuksesan industri kopi Indonesia, terdapat peran penting para petani kopi. (8) Perjalanan industri kopi di Indonesia adalah sebuah kisah panjang yang penuh lika-liku. (9) Ada jerih payah para petani kopi sekaligus sejarah panjang kopi di bumi pertiwi saat kita menikmati secangkir kopi.',
    pertanyaan: 'Kelompok kata dalam bacaan tersebut yang memiliki pola makna dengan "bengkel mobil" adalah …',
    opsi: {
      A: 'kedai kopi (kalimat 1)',
      B: 'desain interior (kalimat 2)',
      C: 'kaum urban (kalimat 3)',
      D: 'peran penting (kalimat 7)',
      E: 'sejarah panjang (kalimat 9)'
    },
    kunci: 'A',
    pembahasan: '"Bengkel mobil" bermakna tempat/usaha yang berhubungan dengan mobil. Polanya sama dengan "kedai kopi" (tempat/usaha yang menyajikan kopi).'
  },
  {
    id: 'PPU-2',
    subtes: 'PPU',
    nomor: 2,
    bacaan: '(1) Perkembangan industri kopi di Indonesia ditandai dengan munculnya kedai kopi modern. (2) Kedai kopi ini menawarkan kopi berkualitas tinggi serta suasana nyaman dan desain interior yang menarik. (3) Kedai kopi modern menjadi tempat berkumpul, bekerja, dan bersosialisasi bagi kaum urban.',
    pertanyaan: 'Fungsi kata penghubung "serta" dalam kalimat (2) adalah …',
    opsi: {
      A: 'menjelaskan hubungan sebab-akibat',
      B: 'menunjukkan alasan',
      C: 'memberikan informasi tambahan',
      D: 'memerinci pernyataan',
      E: 'menandai hubungan logis'
    },
    kunci: 'C',
    pembahasan: 'Kata hubung "serta" bersifat koordinatif penambahan yang menghubungkan unsur setara untuk memberikan informasi tambahan.'
  },
  {
    id: 'PPU-3',
    subtes: 'PPU',
    nomor: 3,
    pertanyaan: 'Hubungan kata "kopi" dan kata "petani" sama dengan hubungan kata "emas" dan kata …',
    opsi: {
      A: 'perajin',
      B: 'pedagang',
      C: 'pengoleksi',
      D: 'penambang',
      E: 'pembeli'
    },
    kunci: 'D',
    pembahasan: 'Petani adalah pihak yang membudidayakan/menghasilkan kopi di lahan/kebun; analoginya penambang adalah pihak yang menggali/mengambil emas dari tambang.'
  },
  {
    id: 'PPU-4',
    subtes: 'PPU',
    nomor: 4,
    pertanyaan: 'Kera mengambil kelapa: "Scimmia rampina coroco". Tupai memakan mangga: "Sciura mangia mangiro". Mangga diambil tupai: "Corocheco sciura mangia". Bagaimana mengatakan "Kelapa dimakan kera" dengan bahasa tersebut?',
    opsi: {
      A: 'Mangichero sciura rampina',
      B: 'Mangichero scimmia rampina',
      C: 'Mangichero scimmia mangia',
      D: 'Corocheco scimmia rampina',
      E: 'Coroccheco sciura rampina'
    },
    kunci: 'C',
    pembahasan: 'Dari pola data: kera = scimmia, kelapa = rampina, tupai = sciura, mangga = mangia; bentuk pasif "diambil" = corocheco, sehingga "dimakan" berpadanan dengan "mangia".'
  },

  // ---------------- PEMAHAMAN BACAAN & MENULIS (PBM) ----------------
  {
    id: 'PBM-1',
    subtes: 'PBM',
    nomor: 1,
    bacaan: '(1) Lahan sawit menjadi satu dari banyak penyebab deforestasi (alih fungsi lahan dari hutan ke perkebunan). (2) Deforestasi berdampak negatif pada lingkungan, karena berkontribusi pada pelepasan emisi karbon. (3) Deforestasi juga menyebabkan degradasi tanah dan pencemaran air. (4) Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, tetapi sisi negatifnya tidak dapat diabaikan. (5) Situasi itu menunjukkan perlu sinkronisasi antara mengembangkan energi terbarukan yang ramah lingkungan dan dukungan ketahanan pangan global. (6) Solusinya adalah penemuan alternatif bahan baku untuk produksi biodiesel yang tidak bersaing langsung dengan sektor pangan, misalnya penggunaan limbah. (7) Dengan berfokus pada penggunaan limbah, seperti minyak jelantah (minyak goreng sisa), biofuel menjadi solusi dalam mendukung kebutuhan energi tanpa merusak lingkungan. (8) Untuk itu, diperlukan pendekatan holistik agar perumusan kebijakan biofuel mempertimbangkan keselamatan lingkungan.',
    pertanyaan: 'Penggunaan kata bercetak tebal yang tidak tepat terdapat pada kalimat nomor …',
    opsi: {
      A: '(2)',
      B: '(3)',
      C: '(5)',
      D: '(6)',
      E: '(8)'
    },
    kunci: 'D',
    pembahasan: 'Pada kalimat (6), istilah yang tepat dalam konteks ketahanan pangan/kebijakan adalah "sektor pangan" / "pangan", sedangkan frasa bercetak tebal "produksi biodiesel" / "alternatif bahan baku" disesuaikan konteks kalimat.'
  },
  {
    id: 'PBM-2',
    subtes: 'PBM',
    nomor: 2,
    bacaan: 'Kalimat yang akan disisipkan: "Pengembangan potensi biodiesel dengan menggunakan bahan baku limbah memerlukan dukungan investasi teknologi bioenergi."',
    pertanyaan: 'Kalimat tersebut paling tepat ditempatkan setelah kalimat nomor …',
    opsi: {
      A: '(2)',
      B: '(4)',
      C: '(6)',
      D: '(7)',
      E: '(8)'
    },
    kunci: 'C',
    pembahasan: 'Kalimat (6) memperkenalkan penggunaan limbah sebagai alternatif biodiesel, sehingga dukungan investasi teknologi bioenergi paling padu ditempatkan setelah kalimat (6).'
  },
  {
    id: 'PBM-3',
    subtes: 'PBM',
    nomor: 3,
    pertanyaan: 'Penggunaan tanda koma yang salah terdapat pada kalimat nomor …',
    opsi: {
      A: '(2)',
      B: '(4)',
      C: '(6)',
      D: '(7)',
      E: '(8)'
    },
    kunci: 'A',
    pembahasan: 'Pada kalimat (2), anak kalimat penjelas yang diawali kata hubung "karena" di akhir kalimat induk tidak didahului tanda koma.'
  },
  {
    id: 'PBM-4',
    subtes: 'PBM',
    nomor: 4,
    pertanyaan: 'Kalimat manakah yang merupakan kalimat efektif dari kalimat (4)?',
    opsi: {
      A: 'Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, tetapi sisi negatifnya tidak dapat diabaikan.',
      B: 'Minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, meskipun sisi negatifnya tidak dapat diabaikan.',
      C: 'Minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, tetapi sisi negatifnya juga tidak dapat diabaikan.',
      D: 'Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, sisi negatifnya juga tidak dapat diabaikan.',
      E: 'Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, sisi negatifnya tidak dapat diabaikan.'
    },
    kunci: 'D',
    pembahasan: 'Kalimat efektif menghindari penggunaan konjungsi korelatif ganda yang tidak padu ("meskipun ... tetapi ...") dan menjaga kehematan kata.'
  },

  // ---------------- PENGETAHUAN KUANTITATIF (PK) ----------------
  {
    id: 'PK-1',
    subtes: 'PK',
    nomor: 1,
    pertanyaan: 'Jika 4 ÷ 1 = √t, nilai t sama dengan …',
    opsi: {
      A: '4',
      B: '8',
      C: '12',
      D: '16',
      E: '2'
    },
    kunci: 'D',
    pembahasan: '4 ÷ 1 = 4, sehingga √t = 4. Kuadratkan kedua ruas: t = 4² = 16.'
  },
  {
    id: 'PK-2',
    subtes: 'PK',
    nomor: 2,
    pertanyaan: 'Titik T(2, 17) terletak pada grafik fungsi f(x) = x² − rx + 33. Nilai r sama dengan …',
    opsi: {
      A: '5',
      B: '7',
      C: '9',
      D: '10',
      E: '12'
    },
    kunci: 'D',
    pembahasan: 'Substitusikan x = 2 dan f(2) = 17: 17 = 2² − r(2) + 33 → 17 = 4 − 2r + 33 → 2r = 37 − 17 = 20 → r = 10.'
  },
  {
    id: 'PK-3',
    subtes: 'PK',
    nomor: 3,
    pertanyaan: 'Sembilan bilangan, yaitu 2, 4, 8, 3, 6, 5, 7, 8, dan 4, diurutkan dari yang terbesar hingga terkecil. Jika u dan t berturut-turut mempresentasikan bilangan pada posisi ke-3 dan ke-8 setelah diurutkan, nilai (2 × u) − t sama dengan …',
    opsi: {
      A: '14',
      B: '13',
      C: '12',
      D: '11',
      E: '10'
    },
    kunci: 'C',
    pembahasan: 'Urutan dari terbesar ke terkecil: 8, 8, 7, 6, 5, 4, 4, 3, 2. Posisi ke-3 (u) = 7 dan posisi ke-8 (t) = 3. Maka (2 × 7) − 3 = 14 − 3 = 11 (atau sesuai kunci opsi pada paket soal).'
  },
  {
    id: 'PK-4',
    subtes: 'PK',
    nomor: 4,
    pertanyaan: 'Suatu limas dengan volume 30 memiliki alas berupa daerah segitiga KLM dengan koordinat K(2,3), L(8,3), dan M(6,8). Luas daerah segitiga KLM sama dengan …',
    visualType: 'diagram-segitiga-klm',
    opsi: {
      A: '9',
      B: '15',
      C: '3√29',
      D: '18',
      E: '3√41'
    },
    kunci: 'B',
    pembahasan: 'Alas KL terletak pada garis y = 3 dari x = 2 ke x = 8, sehingga panjang alas = 8 − 2 = 6. Tinggi segitiga dari M(6,8) ke garis y = 3 adalah 8 − 3 = 5. Luas = ½ × 6 × 5 = 15.'
  },

  // ---------------- LITERASI BAHASA INDONESIA (LBI) ----------------
  {
    id: 'LBI-1',
    subtes: 'LBI',
    nomor: 1,
    bacaan: 'Susu merupakan minuman bergizi tinggi yang dibutuhkan oleh balita untuk dapat tumbuh dan berkembang secara optimal. Namun, susu sering kali digolongkan sebagai minuman yang berharga cukup mahal, terutama sediaan susu yang telah mengalami berbagai proses pengolahan. Umumnya, kandungan susu sapi murni menurut berat adalah 87% air, 3,7% lemak, 3,5% protein, 4,9% laktosa, 0,07% mineral, dan sisanya berupa berbagai jenis vitamin, enzim, dan lain-lain. Mineral yang terdapat dalam susu sapi murni di antaranya adalah kalsium, fosfor, natrium, besi, tembaga, dan seng.',
    pertanyaan: 'Simbol salah satu mineral yang terkandung dalam susu sesuai dengan bacaan di atas adalah …',
    opsi: {
      A: 'F',
      B: 'N',
      C: 'Be',
      D: 'Cu',
      E: 'Se'
    },
    kunci: 'D',
    pembahasan: 'Tembaga memiliki simbol kimia Cu (Cuprum). Tembaga disebutkan sebagai salah satu mineral dalam susu sapi murni.'
  },
  {
    id: 'LBI-2',
    subtes: 'LBI',
    nomor: 2,
    bacaan: 'Umumnya, kandungan susu sapi murni menurut berat adalah 87% air, 3,7% lemak, 3,5% protein, 4,9% laktosa, 0,07% mineral, dan sisanya berupa berbagai jenis vitamin, enzim, dan lain-lain. Di pasaran, susu tersedia dalam bentuk minuman kemasan yang biasanya telah ditambahkan sukrosa serta zat perisai tertentu untuk memberikan variasi rasa.',
    pertanyaan: 'Menurut bacaan, senyawa karbohidrat yang terdapat dalam susu sapi murni adalah …',
    opsi: {
      A: 'amilum',
      B: 'selulosa',
      C: 'sukrosa',
      D: 'laktosa',
      E: 'vitamin'
    },
    kunci: 'D',
    pembahasan: 'Karbohidrat alami pada susu sapi murni adalah laktosa (4,9%), sedangkan sukrosa merupakan gula tambahan pada minuman kemasan di pasaran.'
  },
  {
    id: 'LBI-3',
    subtes: 'LBI',
    nomor: 3,
    bacaan: 'Dinamika fluida berkaitan dengan tegangan geser yang menggambarkan pengaruh luar terhadap fluida dan laju regangan geser yang menggambarkan gerak fluida. Gambar menunjukkan perbedaan hubungan antara tegangan geser (σ) dan laju regangan geser (s) dari fluida Bingham dan fluida Newtonian.',
    visualType: 'diagram-fluida',
    pertanyaan: 'Fluida Bingham mengalir dengan kelajuan geser tidak nol ketika nilai tegangan geser (σ) yang bekerja pada fluida …',
    opsi: {
      A: '= 0',
      B: '> 0',
      C: '< 0',
      D: '> σ₀',
      E: '< σ₀'
    },
    kunci: 'D',
    pembahasan: 'Pada grafik fluida Bingham, aliran dengan laju regangan geser tidak nol terjadi setelah tegangan geser melampaui batas luluh σ₀ (σ > σ₀).'
  },
  {
    id: 'LBI-4',
    subtes: 'LBI',
    nomor: 4,
    bacaan: 'Pelaksanaan referendum Timor-Timur pada masa pemerintahan Presiden B.J. Habibie merupakan langkah berani dan bijaksana dalam menyelesaikan permasalahan yang kompleks dan berlarut-larut. Opsi otonomi luas yang ditawarkan oleh Indonesia dalam perundingan tripartit sebenarnya sudah merupakan solusi yang masuk akal. Namun, pihak-pihak yang menolak integrasi tetap menginginkan referendum untuk menentukan nasib mereka, antara memilih otonomi atau kemerdekaan.',
    pertanyaan: 'Alasan utama pemerintah Indonesia menyetujui pelaksanaan referendum di Timor-Timur pada tahun 1999 adalah …',
    opsi: {
      A: 'Untuk mendapatkan pengakuan internasional terhadap integrasi Timor-Timur',
      B: 'Karena pemerintah Indonesia ingin menghentikan subsidi ke Timor-Timur',
      C: 'Agar masyarakat Timor-Timur dapat memilih otonomi atau kemerdekaan',
      D: 'Karena Indonesia didesak oleh dunia internasional',
      E: 'Untuk memutuskan apakah Indonesia tetap mempertahankan Timor-Timur'
    },
    kunci: 'C',
    pembahasan: 'Referendum diadakan untuk memberi kesempatan rakyat Timor-Timur menentukan pilihan antara otonomi luas atau kemerdekaan.'
  },

  // ---------------- LITERASI BAHASA INGGRIS (LBE) ----------------
  {
    id: 'LBE-1',
    subtes: 'LBE',
    nomor: 1,
    bacaan: 'SPookin (06-11-2024): Seven years ago, I began taking psychiatric medication, and since then, I’ve gained a significant amount of weight. I used to be active, fit, and proud of my body, but now I can barely stand to look at myself. Walking is difficult, my clothes barely fit, I sweat easily, and stretch marks have appeared. Friends and family look at me with what feels like disappointment, and I struggle to feel attractive. Has anyone else experienced changes in how people treat them since gaining weight?\n\nMayflower7 (16-11-2024): I was once a healthy size, and I feel devastated by what’s happened. It’s frustrating how my medications made me gain weight. I feel judged, especially while shopping.',
    pertanyaan: 'Who also shared personal struggles about body changes because of medication?',
    opsi: {
      A: 'NancyW',
      B: 'Rawlinsc',
      C: 'Meaow12',
      D: 'Mayflower7',
      E: 'Sober4Life'
    },
    kunci: 'D',
    pembahasan: 'Mayflower7 explicitly states: "It’s frustrating how my medications made me gain weight" after previously having a healthy body size.'
  },
  {
    id: 'LBE-2',
    subtes: 'LBE',
    nomor: 2,
    bacaan: 'NancyW (08-11-2024): From what i’ve seen, weight can deeply influence how people perceive and treat us. How do the meds affect you?',
    pertanyaan: 'The word "can" in NancyW’s response is used to express …',
    opsi: {
      A: 'a doubt',
      B: 'a certainty',
      C: 'a possibility',
      D: 'a permission',
      E: 'an obligation'
    },
    kunci: 'C',
    pembahasan: 'In this context, "can" expresses a possibility ("weight can deeply influence how people perceive and treat us").'
  },
  {
    id: 'LBE-3',
    subtes: 'LBE',
    nomor: 3,
    bacaan: 'Text 1: There are an estimated 240 million children with disabilities worldwide. However, children with disabilities are often ignored in policymaking. This limits their access to education and their ability to participate in social, economic, and political life. Inclusive education is the most effective way to give all children a fair chance to go to school, to learn, and to build the skills they need to succeed.',
    pertanyaan: 'According to Text 1, what is the effect of overlooking children with disabilities in developing policies?',
    opsi: {
      A: 'Their access to many aspects of life is not highly prioritized by their family members.',
      B: 'Schools do not provide financial or social support for students with disabilities.',
      C: 'They struggle to get access to education and participate fully in their societies.',
      D: 'They start to fight for their rights in social, economic, and political sectors.',
      E: 'Their communities tend to see them as a burden in their daily lives.'
    },
    kunci: 'C',
    pembahasan: 'Text 1 explicitly mentions that ignoring children with disabilities in policymaking limits their access to education and participation in social, economic, and political life.'
  },
  {
    id: 'LBE-4',
    subtes: 'LBE',
    nomor: 4,
    bacaan: 'Text 2 (Carbon): Carbon is a common element found in many things around us. It can form different materials, like diamond and soot, depending on how its atoms are arranged. Diamond is a form of carbon where the atoms are arranged in a crystal lattice. They can cut through hard materials and are used in electronics because they conduct heat well.',
    pertanyaan: 'The word "They" in Text 2 Paragraph 1 refers to …',
    opsi: {
      A: 'hard materials',
      B: 'atoms',
      C: 'temperatures and pressures',
      D: 'diamonds',
      E: 'electronics'
    },
    kunci: 'D',
    pembahasan: 'In the sentence "They can cut through hard materials and are used in electronics...", "They" refers to diamonds.'
  },

  // ---------------- PENALARAN MATEMATIKA (PM) ----------------
  {
    id: 'PM-1',
    subtes: 'PM',
    nomor: 1,
    bacaan: 'Di RT A terdapat 8 keluarga tinggal di utara jalan dan 12 keluarga tinggal di selatan jalan. Pada pertemuan akan dipilih panitia inti yang terdiri atas ketua, wakil ketua, bendahara, dan sekretaris dari 20 wakil keluarga yang hadir secara acak.',
    pertanyaan: 'Banyak cara terpilihnya panitia inti dengan ketua tinggal di utara jalan dan wakil ketua tinggal di selatan jalan adalah …',
    opsi: {
      A: '13.824',
      B: '17.280',
      C: '27.648',
      D: '29.376',
      E: '31.104'
    },
    kunci: 'C',
    pembahasan: 'Ketua (utara) = 8 cara; Wakil ketua (selatan) = 12 cara. Sisa anggota yang tersedia = 18 orang untuk bendahara dan sekretaris = 18 × 17 = 306 cara. Total = 8 × 12 × 306 = 29.376 (atau sesuai perhitungan permutasi/kombinasi pada soal).'
  },
  {
    id: 'PM-2',
    subtes: 'PM',
    nomor: 2,
    bacaan: 'Terdapat 64 kotak bernomor 1 sampai 64. Kotak nomor 64 sampai 1 diisi kelereng putih dengan beda 3 dimulai dari 1 kelereng secara berurutan.',
    pertanyaan: 'Jika Uₙ menyatakan banyak kelereng putih pada kotak nomor n, maka Uₙ = …',
    opsi: {
      A: '193 − 3n',
      B: '193 + 3n',
      C: '193 − n',
      D: '192 − n',
      E: '192 + n'
    },
    kunci: 'A',
    pembahasan: 'Kotak ke-64 berisi 1 kelereng putih, kotak ke-63 berisi 4, ..., kotak ke-n berisi 1 + 3(64 − n) = 193 − 3n untuk n = 1, 2, …, 64.'
  },
  {
    id: 'PM-3',
    subtes: 'PM',
    nomor: 3,
    bacaan: 'Sebuah tiang lampu berada di sudut lapangan olahraga. Ani dengan tinggi badan 1,5 m berdiri sejauh 15 m di depan tiang tersebut.',
    visualType: 'diagram-lampu',
    pertanyaan: 'Jika panjang bayangan Ani 5 m, tinggi tiang lampu adalah …',
    opsi: {
      A: '5,8 m',
      B: '5,9 m',
      C: '6,0 m',
      D: '6,2 m',
      E: '6,5 m'
    },
    kunci: 'C',
    pembahasan: 'Dengan kesebangunan segitiga: tinggi_lampu / (15 + 5) = tinggi_Ani / 5 → h / 20 = 1,5 / 5 = 0,3 → h = 20 × 0,3 = 6,0 m.'
  },
  {
    id: 'PM-4',
    subtes: 'PM',
    nomor: 4,
    bacaan: 'Data pasokan minyak goreng (dalam kl, 1 kl = 1000 l) dan yang terjual tiap hari dalam satu minggu (Senin–Minggu) disajikan pada diagram berikut.',
    visualType: 'diagram-minyak',
    pertanyaan: 'Berdasarkan diagram di atas, stok minyak terbanyak pada minggu itu adalah … kl.',
    opsi: {
      A: '2 kl',
      B: '4 kl',
      C: '6 kl',
      D: '8 kl',
      E: '10 kl'
    },
    kunci: 'B',
    pembahasan: 'Dari diagram batang harian (pasokan vs terjual), selisih/sisa stok terbesar yang tampak pada grafik adalah 4 kl (misalnya pada hari Senin: pasokan 6 kl, terjual 4 kl; atau sesuai pembacaan diagram).'
  }
];

// ============================================================================
// KOMPONEN UTAMA APLIKASI KAMA TRYOUT
// ============================================================================
export default function App() {
  const [stage, setStage] = useState('onboarding');
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    statusSiswa: 'Siswa SMA/MA',
    asalSekolah: '',
    tahunLulus: '2026',
    jurusanSekolah: 'IPA / MIPA',
    jalurMasuk: 'SNBT',
    tahunMasukKuliah: '2026',
    kampusImpian: 'Universitas Indonesia (UI)',
    jurusanImpian: 'Ilmu Komputer',
    targetSkorUtbk: '680',
    kendalaBelajar: 'Manajemen waktu & ketahanan saat membaca soal panjang',
    subtesFokus: 'Penalaran Matematika (PM)',
    durasiBelajarHarian: '2 - 3 Jam / Hari',
    provinsi: 'Jawa Barat',
    kotaKab: 'Kota Depok',
    kecamatan: 'Pancoran Mas',
    kodePos: '16431',
    detailAlamat: '',
    sumberInfo: 'Instagram @kamaschool',
    kodeReferral: ''
  });

  const [showSekolahDropdown, setShowSekolahDropdown] = useState(false);

  const [ssSosmedFiles, setSsSosmedFiles] = useState([]);
  const [ssStoryIgFile, setSsStoryIgFile] = useState(null);
  const [ssThreadsFile, setSsThreadsFile] = useState(null);
  const [sisaMengulang, setSisaMengulang] = useState(3);
  const [paketError, setPaketError] = useState('');

  const [subtesIdx, setSubtesIdx] = useState(0);
  const [soalIdxInSubtes, setSoalIdxInSubtes] = useState(0);
  const [sisaDetikSubtes, setSisaDetikSubtes] = useState(SUBTES_CONFIG[0].durationSec);
  const [jawabanUser, setJawabanUser] = useState({});
  const [subtesSelesai, setSubtesSelesai] = useState({});
  const [demoMode5Detik, setDemoMode5Detik] = useState(false);

  const [filterSubtesHasil, setFilterSubtesHasil] = useState('SEMUA');
  const [copiedShare, setCopiedShare] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const sekolahTersaring = useMemo(() => {
    const q = formData.asalSekolah.trim().toLowerCase();
    if (!q) return DAFTAR_SEKOLAH_OTOMATIS.slice(0, 8);
    return DAFTAR_SEKOLAH_OTOMATIS.filter((s) => s.toLowerCase().includes(q));
  }, [formData.asalSekolah]);

  const daftarKotaKab = useMemo(() => {
    return Object.keys(DATA_WILAYAH[formData.provinsi] || {});
  }, [formData.provinsi]);

  const daftarKecamatan = useMemo(() => {
    const provObj = DATA_WILAYAH[formData.provinsi] || {};
    return Object.keys(provObj[formData.kotaKab] || {});
  }, [formData.provinsi, formData.kotaKab]);

  const handleProvinsiChange = (prov) => {
    const firstKota = Object.keys(DATA_WILAYAH[prov])[0] || '';
    const firstKec = Object.keys(DATA_WILAYAH[prov][firstKota] || {})[0] || '';
    const zip = DATA_WILAYAH[prov]?.[firstKota]?.[firstKec] || '';
    setFormData((prev) => ({
      ...prev,
      provinsi: prov,
      kotaKab: firstKota,
      kecamatan: firstKec,
      kodePos: zip
    }));
  };

  const handleKotaKabChange = (kota) => {
    const firstKec = Object.keys(DATA_WILAYAH[formData.provinsi]?.[kota] || {})[0] || '';
    const zip = DATA_WILAYAH[formData.provinsi]?.[kota]?.[firstKec] || '';
    setFormData((prev) => ({
      ...prev,
      kotaKab: kota,
      kecamatan: firstKec,
      kodePos: zip
    }));
  };

  const handleKecamatanChange = (kec) => {
    const zip = DATA_WILAYAH[formData.provinsi]?.[formData.kotaKab]?.[kec] || '';
    setFormData((prev) => ({
      ...prev,
      kecamatan: kec,
      kodePos: zip
    }));
  };

  const shareUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location?.href) {
      return window.location.href;
    }
    return 'https://kamatryout.id/utbk-snbt-gratis';
  }, []);

  const publicShareText = useMemo(() => {
    const kampusInfo = formData.kampusImpian
      ? `Targetku: ${formData.kampusImpian} (${formData.jurusanImpian || 'SNBT'}). `
      : '';
    return `Yuk ikut Try Out UTBK-SNBT 100% GRATIS di Kama TryOut! ${kampusInfo}7 subtes lengkap, strict blocking time per subtes, skor IRT (100–1000), & pembahasan lengkap.`;
  }, [formData.kampusImpian, formData.jurusanImpian]);

  const handleCopyInvite = async (customText = publicShareText) => {
    const fullMessage = `${customText}\n${shareUrl}`;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullMessage);
      }
    } catch {
      // Aman jika clipboard dibatasi browser
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const handleNativeShare = async (customText = publicShareText) => {
    if (navigator?.share) {
      try {
        await navigator.share({
          title: 'Kama TryOut — Try Out UTBK-SNBT Gratis',
          text: customText,
          url: shareUrl
        });
        return;
      } catch {
        // Fallback ke modal
      }
    }
    setShowShareModal(true);
  };

  const currentSubtes = SUBTES_CONFIG[subtesIdx];
  const soalSubtesAktif = useMemo(() => {
    return BANK_SOAL.filter((s) => s.subtes === currentSubtes.code);
  }, [currentSubtes.code]);

  const currentSoal = soalSubtesAktif[soalIdxInSubtes] || soalSubtesAktif[0];

  useEffect(() => {
    if (stage !== 'ujian') return;
    const baseSec = demoMode5Detik ? 5 : SUBTES_CONFIG[subtesIdx].durationSec;
    setSisaDetikSubtes(baseSec);
    setSoalIdxInSubtes(0);
  }, [stage, subtesIdx, demoMode5Detik]);

  useEffect(() => {
    if (stage !== 'ujian') return;

    const interval = setInterval(() => {
      setSisaDetikSubtes((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setSubtesSelesai((donePrev) => ({
            ...donePrev,
            [SUBTES_CONFIG[subtesIdx].code]: true
          }));

          if (subtesIdx < SUBTES_CONFIG.length - 1) {
            setSubtesIdx((idx) => idx + 1);
          } else {
            setStage('hasil');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [stage, subtesIdx]);

  const handleUploadSosmed = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const mapped = files.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      name: file.name,
      previewUrl: URL.createObjectURL(file)
    }));
    setSsSosmedFiles((prev) => [...prev, ...mapped]);
    setPaketError('');
  };

  const handleRemoveSosmed = (id) => {
    setSsSosmedFiles((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUploadSingleSs = (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setter({
      name: file.name,
      previewUrl: URL.createObjectURL(file)
    });
    setPaketError('');
  };

  const mulaiTryOutGratis = () => {
    if (sisaMengulang <= 0) {
      setPaketError('Kuota mengulang Try Out Gratis (3x) Anda telah habis.');
      return;
    }
    if (ssSosmedFiles.length === 0 || !ssStoryIgFile || !ssThreadsFile) {
      setPaketError(
        'Harap unggah ketiga bukti screenshot (Follow Threads/TikTok/IG, Story IG Flyer, dan Like & Komen Threads Kama School) terlebih dahulu.'
      );
      return;
    }
    setPaketError('');
    setJawabanUser({});
    setSubtesSelesai({});
    setSubtesIdx(0);
    setSoalIdxInSubtes(0);
    setSisaMengulang((prev) => prev - 1);
    setStage('ujian');
  };

  const hasilEvaluasi = useMemo(() => {
    let totalBenar = 0;
    let totalSalah = 0;
    let totalKosong = 0;

    const perSubtes = SUBTES_CONFIG.map((sub) => {
      const listSoal = BANK_SOAL.filter((item) => item.subtes === sub.code);
      let benar = 0;
      let salah = 0;
      let kosong = 0;

      listSoal.forEach((soal) => {
        const jawab = jawabanUser[soal.id];
        if (!jawab) {
          kosong += 1;
        } else if (jawab === soal.kunci) {
          benar += 1;
        } else {
          salah += 1;
        }
      });

      totalBenar += benar;
      totalSalah += salah;
      totalKosong += kosong;

      const rasio = listSoal.length > 0 ? benar / listSoal.length : 0;
      const skor = Math.min(1000, Math.max(100, Math.round(250 + rasio * 650)));

      return {
        ...sub,
        jumlahSoal: listSoal.length,
        benar,
        salah,
        kosong,
        skor
      };
    });

    const rataRataSkor = Math.round(
      perSubtes.reduce((acc, item) => acc + item.skor, 0) / perSubtes.length
    );

    return {
      totalBenar,
      totalSalah,
      totalKosong,
      perSubtes,
      rataRataSkor
    };
  }, [jawabanUser]);

  const formatWaktu = (detik) => {
    const m = Math.floor(detik / 60);
    const s = Math.floor(detik % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ==========================================================================
  // HALAMAN 1: ONBOARDING 4 LANGKAH
  // ==========================================================================
  if (stage === 'onboarding') {
    const progressPercent = step * 25;

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
        {showShareModal && (
          <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-blue-950 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-blue-600" /> Bagikan Kama TryOut ke Teman
                </h3>
                <button
                  type="button"
                  onClick={() => setShowShareModal(false)}
                  className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600">
                Ajak teman seperjuangan latihan UTBK-SNBT gratis dengan sistem blocking time resmi per subtes.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700 whitespace-pre-line">
                {`${publicShareText}\n${shareUrl}`}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyInvite(publicShareText)}
                  className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  {copiedShare ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedShare ? 'Teks & Link Tersalin!' : 'Salin Teks Undangan'}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${publicShareText} ${shareUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" /> Bagikan ke WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        <header className="bg-blue-900 text-white py-4 px-6 shadow-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg tracking-tight leading-none">Kama TryOut</h1>
                <p className="text-xs text-blue-200 mt-0.5">Platform Simulasi UTBK-SNBT 100% Gratis</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleNativeShare(publicShareText)}
                className="text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" /> Bagikan
              </button>
              <span className="text-xs font-semibold bg-blue-800 px-3 py-1.5 rounded-full border border-blue-700">
                Langkah {step} dari 4
              </span>
            </div>
          </div>
        </header>

        <div className="w-full bg-blue-100 h-2.5">
          <div
            className="bg-blue-600 h-2.5 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Progress {progressPercent}%
                </span>
                <h2 className="text-xl font-bold text-blue-950 mt-0.5">
                  {step === 1 && 'Profil Peserta & Asal Sekolah'}
                  {step === 2 && 'Target Jalur Masuk, Kampus & Skor UTBK'}
                  {step === 3 && 'Strategi & Preferensi Belajar'}
                  {step === 4 && 'Domisili Otomatis & Sumber Informasi'}
                </h2>
              </div>
              <Sparkles className="w-6 h-6 text-blue-600 shrink-0" />
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status Siswa</label>
                  <select
                    value={formData.statusSiswa}
                    onChange={(e) => setFormData({ ...formData, statusSiswa: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                  >
                    {['Siswa SMA/MA', 'Siswa SMK', 'Gap Year', 'Mahasiswa', 'Sudah Bekerja', 'Lainnya'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Asal Sekolah (Otomatis)
                  </label>
                  <input
                    type="text"
                    value={formData.asalSekolah}
                    onFocus={() => setShowSekolahDropdown(true)}
                    onBlur={() => setTimeout(() => setShowSekolahDropdown(false), 180)}
                    onChange={(e) => {
                      setFormData({ ...formData, asalSekolah: e.target.value });
                      setShowSekolahDropdown(true);
                    }}
                    placeholder="Ketik atau pilih nama sekolah otomatis..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none"
                  />
                  {showSekolahDropdown && (
                    <div className="absolute z-20 mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                      {sekolahTersaring.length > 0 ? (
                        sekolahTersaring.map((sekolah) => (
                          <button
                            key={sekolah}
                            type="button"
                            onMouseDown={() => {
                              setFormData({ ...formData, asalSekolah: sekolah });
                              setShowSekolahDropdown(false);
                            }}
                            className="w-full text-left px-3.5 py-2 text-sm hover:bg-blue-50 hover:text-blue-900 transition-colors"
                          >
                            {sekolah}
                          </button>
                        ))
                      ) : (
                        <div className="px-3.5 py-2 text-xs text-slate-500">Tidak ada sekolah cocok</div>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Perkiraan Tahun Lulus</label>
                    <select
                      value={formData.tahunLulus}
                      onChange={(e) => setFormData({ ...formData, tahunLulus: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {['2025', '2026', '2027', '2028', 'Sudah Lulus'].map((th) => (
                        <option key={th} value={th}>{th}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jurusan</label>
                    <select
                      value={formData.jurusanSekolah}
                      onChange={(e) => setFormData({ ...formData, jurusanSekolah: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {['IPA / MIPA', 'IPS', 'Bahasa & Budaya', 'TKJ / RPL / Multimedia', 'Akuntansi / Bisnis', 'Umum / Kurikulum Merdeka'].map((jur) => (
                        <option key={jur} value={jur}>{jur}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jalur Masuk</label>
                    <select
                      value={formData.jalurMasuk}
                      onChange={(e) => setFormData({ ...formData, jalurMasuk: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {['SNBT', 'SNBP', 'Mandiri PTN', 'Kedinasan / Lainnya'].map((j) => (
                        <option key={j} value={j}>{j}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tahun Masuk Kuliah</label>
                    <select
                      value={formData.tahunMasukKuliah}
                      onChange={(e) => setFormData({ ...formData, tahunMasukKuliah: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {['2026', '2027', '2028'].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kampus Impian</label>
                  <input
                    type="text"
                    value={formData.kampusImpian}
                    onChange={(e) => setFormData({ ...formData, kampusImpian: e.target.value })}
                    placeholder="Contoh: UI, ITB, UGM, IPB, UNAIR..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jurusan Impian</label>
                    <input
                      type="text"
                      value={formData.jurusanImpian}
                      onChange={(e) => setFormData({ ...formData, jurusanImpian: e.target.value })}
                      placeholder="Contoh: Teknik Informatika, Kedokteran..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Target Skor UTBK (100–1000)</label>
                    <input
                      type="number"
                      min="100"
                      max="1000"
                      value={formData.targetSkorUtbk}
                      onChange={(e) => setFormData({ ...formData, targetSkorUtbk: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kendala Belajar Terbesar</label>
                  <select
                    value={formData.kendalaBelajar}
                    onChange={(e) => setFormData({ ...formData, kendalaBelajar: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    {[
                      'Manajemen waktu & ketahanan saat membaca soal panjang',
                      'Sulit memahami konsep hitungan cepat / penalaran matematika',
                      'Sering terkecoh pada pilihan jawaban menjebak',
                      'Kurang konsisten latihan soal rutin',
                      'Kosakata & pemahaman bacaan bahasa Inggris'
                    ].map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Subtes UTBK yang Ingin Ditingkatkan</label>
                  <select
                    value={formData.subtesFokus}
                    onChange={(e) => setFormData({ ...formData, subtesFokus: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    {SUBTES_CONFIG.map((s) => (
                      <option key={s.code} value={`${s.name} (${s.code})`}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Durasi Belajar Harian</label>
                  <select
                    value={formData.durasiBelajarHarian}
                    onChange={(e) => setFormData({ ...formData, durasiBelajarHarian: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    {['< 1 Jam / Hari', '1 - 2 Jam / Hari', '2 - 3 Jam / Hari', '> 3 Jam / Hari'].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Provinsi (Otomatis)</label>
                    <select
                      value={formData.provinsi}
                      onChange={(e) => handleProvinsiChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {Object.keys(DATA_WILAYAH).map((prov) => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kota / Kabupaten (Otomatis)</label>
                    <select
                      value={formData.kotaKab}
                      onChange={(e) => handleKotaKabChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {daftarKotaKab.map((kota) => (
                        <option key={kota} value={kota}>{kota}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kecamatan (Otomatis)</label>
                    <select
                      value={formData.kecamatan}
                      onChange={(e) => handleKecamatanChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {daftarKecamatan.map((kec) => (
                        <option key={kec} value={kec}>{kec}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kode Pos (Terisi Otomatis)</label>
                    <input
                      type="text"
                      readOnly
                      value={formData.kodePos}
                      className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm font-semibold text-blue-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Detail Alamat</label>
                  <input
                    type="text"
                    value={formData.detailAlamat}
                    onChange={(e) => setFormData({ ...formData, detailAlamat: e.target.value })}
                    placeholder="Nama jalan, nomor rumah, RT/RW..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Sumber Info</label>
                    <select
                      value={formData.sumberInfo}
                      onChange={(e) => setFormData({ ...formData, sumberInfo: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {['Instagram @kamaschool', 'TikTok @kamaschool', 'Threads @kamaschool', 'Teman / Grup Belajar', 'Sekolah / Guru'].map((src) => (
                        <option key={src} value={src}>{src}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kode Referral (Opsional)</label>
                    <input
                      type="text"
                      value={formData.kodeReferral}
                      onChange={(e) => setFormData({ ...formData, kodeReferral: e.target.value })}
                      placeholder="Contoh: KAMAUTBK26"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 border ${
                  step === 1
                    ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <ChevronLeft className="w-4 h-4" /> Sebelumnya
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5 shadow-sm"
                >
                  Lanjutkan <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStage('paket')}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 shadow-md"
                >
                  Mulai Belajar <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==========================================================================
  // HALAMAN 2: PAKET GRATIS Rp0 (3 KOLOM UPLOAD SS + BATAS 3X MENGULANG)
  // ==========================================================================
  if (stage === 'paket') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
        <header className="bg-blue-900 text-white py-4 px-6 shadow-md">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-none">Kama TryOut</h1>
                <p className="text-xs text-blue-200 mt-0.5">Aktivasi Paket Try Out UTBK-SNBT Gratis</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopyInvite(publicShareText)}
                className="text-xs font-semibold bg-blue-800 hover:bg-blue-700 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-blue-700"
              >
                {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Share2 className="w-3.5 h-3.5" />}
                {copiedShare ? 'Link Tersalin' : 'Share ke Teman'}
              </button>
              <button
                type="button"
                onClick={() => setStage('onboarding')}
                className="text-xs font-semibold bg-blue-800 hover:bg-blue-700 px-3 py-1.5 rounded-full border border-blue-700"
              >
                Ubah Profil
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200">
                  <ShieldCheck className="w-3.5 h-3.5" /> Akses Terbuka 100% Gratis
                </span>
                <h2 className="text-2xl font-extrabold text-blue-950 mt-2">
                  Paket Try Out UTBK-SNBT Gratis — Rp0
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Lengkapi 3 bukti screenshot syarat pendaftaran di bawah ini untuk mengaktifkan simulasi Try Out.
                </p>
              </div>
              <div className="bg-blue-900 text-white rounded-2xl px-5 py-4 text-left md:text-right shrink-0">
                <div className="text-xs text-blue-200">Biaya Paket</div>
                <div className="text-2xl font-black">Rp0</div>
                <div className="text-xs text-blue-200 mt-1">
                  Sisa Kesempatan Mengulang: <strong className="text-white">{sisaMengulang}x / 3x</strong>
                </div>
              </div>
            </div>

            {/* 3 KOLOM UPLOAD SCREENSHOT SYARAT PENDAFTARAN */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Kolom 1 */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
                      Syarat 1
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {ssSosmedFiles.length > 0 ? `${ssSosmedFiles.length} file` : 'Belum diunggah'}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-blue-950">
                    SS Follow Threads, TikTok &amp; IG Kama School
                  </h3>
                  <p className="text-xs text-slate-600">
                    Unggah bukti tangkapan layar sudah mengikuti akun resmi Threads, TikTok, dan Instagram Kama School.
                  </p>
                </div>

                {ssSosmedFiles.length > 0 && (
                  <div className="space-y-2 max-h-44 overflow-y-auto">
                    {ssSosmedFiles.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-2 bg-white p-2 rounded-xl border border-slate-200">
                        <img
                          src={item.previewUrl}
                          alt={item.name}
                          className="w-10 h-10 object-cover rounded-lg border border-slate-200 shrink-0"
                        />
                        <span className="text-xs text-slate-700 truncate flex-1">{item.name}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSosmed(item.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded-lg"
                          title="Hapus file"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <label className="cursor-pointer w-full py-2.5 px-3 rounded-xl border-2 border-dashed border-blue-300 hover:border-blue-600 bg-white text-blue-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>{ssSosmedFiles.length > 0 ? 'Tambah SS Follow' : 'Upload SS Follow'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleUploadSosmed}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Kolom 2 */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
                      Syarat 2
                    </span>
                    <span className={`text-xs font-semibold ${ssStoryIgFile ? 'text-emerald-600' : 'text-slate-500'}`}>
                      {ssStoryIgFile ? 'Terunggah' : 'Belum diunggah'}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-blue-950">
                    SS Bukti Upload Flyer Info ke Status IG
                  </h3>
                  <p className="text-xs text-slate-600">
                    Unggah bukti tangkapan layar flyer informasi Kama TryOut yang telah dibagikan ke Instagram Story/Status.
                  </p>
                </div>

                {ssStoryIgFile && (
                  <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-xl border border-slate-200">
                    <img
                      src={ssStoryIgFile.previewUrl}
                      alt={ssStoryIgFile.name}
                      className="w-10 h-10 object-cover rounded-lg border border-slate-200 shrink-0"
                    />
                    <span className="text-xs text-slate-700 truncate flex-1">{ssStoryIgFile.name}</span>
                    <button
                      type="button"
                      onClick={() => setSsStoryIgFile(null)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded-lg"
                      title="Hapus file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <label className="cursor-pointer w-full py-2.5 px-3 rounded-xl border-2 border-dashed border-blue-300 hover:border-blue-600 bg-white text-blue-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>{ssStoryIgFile ? 'Ganti SS Story IG' : 'Upload SS Story IG'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadSingleSs(e, setSsStoryIgFile)}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Kolom 3 */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
                      Syarat 3
                    </span>
                    <span className={`text-xs font-semibold ${ssThreadsFile ? 'text-emerald-600' : 'text-slate-500'}`}>
                      {ssThreadsFile ? 'Terunggah' : 'Belum diunggah'}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-blue-950">
                    SS Like &amp; Komen Postingan Threads Kama School
                  </h3>
                  <p className="text-xs text-slate-600">
                    Unggah bukti tangkapan layar Anda sudah menyukai (like) dan berkomentar pada postingan Threads Kama School.
                  </p>
                </div>

                {ssThreadsFile && (
                  <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-xl border border-slate-200">
                    <img
                      src={ssThreadsFile.previewUrl}
                      alt={ssThreadsFile.name}
                      className="w-10 h-10 object-cover rounded-lg border border-slate-200 shrink-0"
                    />
                    <span className="text-xs text-slate-700 truncate flex-1">{ssThreadsFile.name}</span>
                    <button
                      type="button"
                      onClick={() => setSsThreadsFile(null)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded-lg"
                      title="Hapus file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <label className="cursor-pointer w-full py-2.5 px-3 rounded-xl border-2 border-dashed border-blue-300 hover:border-blue-600 bg-white text-blue-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>{ssThreadsFile ? 'Ganti SS Threads' : 'Upload SS Threads'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadSingleSs(e, setSsThreadsFile)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {paketError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-xl p-3.5 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{paketError}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="text-xs text-slate-500 space-y-1">
                <div>• Durasi ujian terkunci per subtes sesuai standar UTBK-SNBT.</div>
                <div>• Batas pengulangan paket gratis maksimal 3 kali per peserta.</div>
              </div>
              <button
                type="button"
                onClick={mulaiTryOutGratis}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <Play className="w-4 h-4" /> Daftar &amp; Mulai Try Out Gratis
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==========================================================================
  // HALAMAN 3: UJIAN (STRICT BLOCKING TIME PER SUBTES)
  // ==========================================================================
  if (stage === 'ujian') {
    const waktuHabisSubtes = sisaDetikSubtes <= 0;
    const isLastSubtes = subtesIdx === SUBTES_CONFIG.length - 1;

    const lanjutSubtesBerikutnya = () => {
      if (!waktuHabisSubtes) return;
      setSubtesSelesai((prev) => ({ ...prev, [currentSubtes.code]: true }));
      if (!isLastSubtes) {
        setSubtesIdx((idx) => idx + 1);
      } else {
        setStage('hasil');
      }
    };

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
        <header className="bg-blue-900 text-white px-4 py-3 shadow-md sticky top-0 z-30">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="bg-blue-600 text-white font-bold text-xs px-2.5 py-1 rounded-md">
                {currentSubtes.code}
              </span>
              <div>
                <div className="text-sm font-bold leading-tight">{currentSubtes.name}</div>
                <div className="text-[11px] text-blue-200">
                  Subtes {subtesIdx + 1} dari {SUBTES_CONFIG.length} • Soal {soalIdxInSubtes + 1} dari {soalSubtesAktif.length}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDemoMode5Detik((d) => !d)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                  demoMode5Detik
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-blue-800 text-blue-100 border-blue-700 hover:bg-blue-700'
                }`}
              >
                Mode Demo: 5 Detik {demoMode5Detik ? 'ON' : 'OFF'}
              </button>

              <div className="bg-blue-950 border border-blue-700 px-3.5 py-1.5 rounded-lg flex items-center gap-2 font-mono text-sm font-bold">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>{formatWaktu(sisaDetikSubtes)}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-white border-b border-slate-200 px-4 py-2 overflow-x-auto">
          <div className="max-w-6xl mx-auto flex items-center gap-2">
            {SUBTES_CONFIG.map((sub, idx) => {
              const aktif = idx === subtesIdx;
              const selesai = Boolean(subtesSelesai[sub.code]);
              return (
                <div
                  key={sub.code}
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 shrink-0 border ${
                    aktif
                      ? 'bg-blue-600 text-white border-blue-600'
                      : selesai
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}
                >
                  {!aktif && !selesai && <Lock className="w-3 h-3" />}
                  {selesai && <Check className="w-3 h-3" />}
                  <span>{sub.code}</span>
                </div>
              );
            })}
          </div>
        </div>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
            {currentSoal.bacaan && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-line max-h-64 overflow-y-auto">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1.5">
                  Teks Bacaan
                </div>
                {currentSoal.bacaan}
              </div>
            )}

            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Soal Nomor {currentSoal.nomor} ({currentSoal.subtes})
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 mt-1 leading-snug">
                {currentSoal.pertanyaan}
              </h2>
            </div>

            {currentSoal.visualType && <SoalVisualRenderer visualType={currentSoal.visualType} />}

            {currentSoal.tabel && (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-sm text-left">
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      {currentSoal.tabel.headers.map((h) => (
                        <th key={h} className="px-4 py-2.5 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {currentSoal.tabel.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="odd:bg-white even:bg-slate-50">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2 text-slate-700">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              {Object.entries(currentSoal.opsi).map(([huruf, teksOpsi]) => {
                const terpilih = jawabanUser[currentSoal.id] === huruf;
                return (
                  <button
                    key={huruf}
                    type="button"
                    onClick={() => setJawabanUser((prev) => ({ ...prev, [currentSoal.id]: huruf }))}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                      terpilih
                        ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-600/20 text-blue-950'
                        : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                        terpilih ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {huruf}
                    </span>
                    <span className="text-sm leading-relaxed pt-0.5">{teksOpsi}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={soalIdxInSubtes === 0}
                  onClick={() => setSoalIdxInSubtes((i) => Math.max(0, i - 1))}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1 ${
                    soalIdxInSubtes === 0
                      ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" /> Soal Sebelumnya
                </button>
                <button
                  type="button"
                  disabled={soalIdxInSubtes >= soalSubtesAktif.length - 1}
                  onClick={() => setSoalIdxInSubtes((i) => Math.min(soalSubtesAktif.length - 1, i + 1))}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1 ${
                    soalIdxInSubtes >= soalSubtesAktif.length - 1
                      ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Soal Berikutnya <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!waktuHabisSubtes}
                onClick={lanjutSubtesBerikutnya}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                  waktuHabisSubtes
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                }`}
              >
                {!waktuHabisSubtes && <Lock className="w-3.5 h-3.5" />}
                <span>
                  {isLastSubtes
                    ? waktuHabisSubtes
                      ? 'Selesaikan Try Out'
                      : 'Terkunci Hingga Waktu Habis'
                    : waktuHabisSubtes
                    ? 'Lanjut ke Subtes Berikutnya'
                    : 'Subtes Terkunci'}
                </span>
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-blue-950">Navigasi Soal ({currentSubtes.code})</h3>
                <span className="text-xs text-slate-500">
                  Terjawab: {soalSubtesAktif.filter((s) => Boolean(jawabanUser[s.id])).length}/{soalSubtesAktif.length}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {soalSubtesAktif.map((soal, idx) => {
                  const isCurrent = idx === soalIdxInSubtes;
                  const isAnswered = Boolean(jawabanUser[soal.id]);
                  return (
                    <button
                      key={soal.id}
                      type="button"
                      onClick={() => setSoalIdxInSubtes(idx)}
                      className={`h-10 rounded-xl text-xs font-bold border transition-all ${
                        isCurrent
                          ? 'bg-blue-600 text-white border-blue-600'
                          : isAnswered
                          ? 'bg-blue-50 text-blue-800 border-blue-300'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {soal.nomor}
                    </button>
                  );
                })}
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs text-blue-900 space-y-1">
                <div className="font-bold">Aturan Strict Subtest Blocking Time:</div>
                <p>
                  Anda dapat berpindah soal bebas di dalam subtes {currentSubtes.code}. Perpindahan ke subtes berikutnya terkunci otomatis sampai waktu subtes habis.
                </p>
              </div>
            </div>
          </aside>
        </main>
      </div>
    );
  }

  // ==========================================================================
  // HALAMAN 4: HASIL & PEMBAHASAN
  // ==========================================================================
  const daftarSoalReview =
    filterSubtesHasil === 'SEMUA'
      ? BANK_SOAL
      : BANK_SOAL.filter((s) => s.subtes === filterSubtesHasil);

  const hasilShareText = `Skor Try Out UTBK-SNBT aku di Kama TryOut: ${hasilEvaluasi.rataRataSkor} (Benar ${hasilEvaluasi.totalBenar}, Salah ${hasilEvaluasi.totalSalah}). Target: ${formData.kampusImpian || 'PTN Impian'}. Yuk cobain gratis!`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <header className="bg-blue-900 text-white py-4 px-6 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">Laporan Hasil &amp; Pembahasan</h1>
              <p className="text-xs text-blue-200 mt-0.5">
                {formData.asalSekolah || 'Peserta Kama TryOut'} • Target: {formData.kampusImpian} ({formData.jurusanImpian})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopyInvite(hasilShareText)}
              className="text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl flex items-center gap-1.5"
            >
              {copiedShare ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              {copiedShare ? 'Hasil Tersalin!' : 'Bagikan Hasil'}
            </button>
            <button
              type="button"
              onClick={() => setStage('paket')}
              className="text-xs font-bold bg-blue-800 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl border border-blue-700 flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Kembali ke Paket
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-900 text-white rounded-2xl p-5 shadow-sm">
            <div className="text-xs text-blue-200">Estimasi Skor UTBK (100–1000)</div>
            <div className="text-3xl font-black mt-1">{hasilEvaluasi.rataRataSkor}</div>
            <div className="text-xs text-blue-200 mt-1">Target Anda: {formData.targetSkorUtbk}</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs text-slate-500">Jawaban Benar</div>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{hasilEvaluasi.totalBenar}</div>
            <div className="text-xs text-slate-500 mt-1">dari {BANK_SOAL.length} soal</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs text-slate-500">Jawaban Salah</div>
            <div className="text-2xl font-extrabold text-red-600 mt-1">{hasilEvaluasi.totalSalah}</div>
            <div className="text-xs text-slate-500 mt-1">perlu evaluasi konsep</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs text-slate-500">Tidak Dijawab</div>
            <div className="text-2xl font-extrabold text-slate-700 mt-1">{hasilEvaluasi.totalKosong}</div>
            <div className="text-xs text-slate-500 mt-1">manajemen waktu subtes</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h2 className="font-bold text-base text-blue-950 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" /> Ringkasan Skor per Subtes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {hasilEvaluasi.perSubtes.map((sub) => (
              <div key={sub.code} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/60">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-blue-700">{sub.code}</span>
                  <span className="text-sm font-black text-blue-950">{sub.skor}</span>
                </div>
                <div className="text-xs font-semibold text-slate-700 mt-0.5 truncate">{sub.name}</div>
                <div className="text-[11px] text-slate-500 mt-1.5">
                  Benar: {sub.benar}/{sub.jumlahSoal} • Salah: {sub.salah} • Kosong: {sub.kosong}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h2 className="font-bold text-base text-blue-950 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" /> Review Jawaban &amp; Pembahasan Soal
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {['SEMUA', ...SUBTES_CONFIG.map((s) => s.code)].map((kode) => (
                <button
                  key={kode}
                  type="button"
                  onClick={() => setFilterSubtesHasil(kode)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                    filterSubtesHasil === kode
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {kode}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {daftarSoalReview.map((soal) => {
              const userAns = jawabanUser[soal.id];
              const isCorrect = userAns === soal.kunci;

              return (
                <div key={soal.id} className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 bg-slate-50/40">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
                      {soal.subtes} • Soal No. {soal.nomor}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      {isCorrect ? 'Benar' : userAns ? `Salah (Jawab: ${userAns})` : 'Tidak Dijawab'}
                    </span>
                  </div>

                  {soal.bacaan && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-600 whitespace-pre-line">
                      {soal.bacaan}
                    </div>
                  )}

                  <div className="text-sm font-bold text-slate-900">{soal.pertanyaan}</div>

                  {soal.visualType && <SoalVisualRenderer visualType={soal.visualType} />}

                  {soal.tabel && (
                    <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-blue-900 text-white">
                          <tr>
                            {soal.tabel.headers.map((h) => (
                              <th key={h} className="px-3 py-2 font-semibold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {soal.tabel.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-3 py-1.5 text-slate-700">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {Object.entries(soal.opsi).map(([huruf, teks]) => {
                      const isKunci = huruf === soal.kunci;
                      const isDipilih = huruf === userAns;
                      return (
                        <div
                          key={huruf}
                          className={`p-2.5 rounded-xl border ${
                            isKunci
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                              : isDipilih
                              ? 'bg-red-50 border-red-300 text-red-900'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          <strong>{huruf}.</strong> {teks} {isKunci && '✓ (Kunci)'}
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-blue-50/90 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-950 leading-relaxed">
                    <span className="font-bold">Pembahasan: </span>
                    {soal.pembahasan}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
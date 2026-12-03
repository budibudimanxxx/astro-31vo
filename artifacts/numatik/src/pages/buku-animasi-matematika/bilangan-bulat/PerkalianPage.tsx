import { pickLang } from "@/lib/pickLang";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Calculator, Target, AlertCircle, Zap } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

/* ── Helper: buat komponen animasi busur generik ──────────────── */
const makePatternSVG = (
  rows: string[],
  arcLabel: string,
  rowColor: string,
  rowBg: string,
  rowBorder: string,
  arcStroke: string,
  arcLabel_color: string,
  conclusionColor1: string,
  conclusionColor2: string,
) => {
  const rowY    = (i: number) => 46 + i * 52;
  const rightX  = 390;
  const arcOutX = 448;
  const nArcs   = rows.length - 1;
  const svgH    = rowY(rows.length) + 60;

  return function PatternSVG({ conclusionText }: { conclusionText: string }) {
    const [step, setStep] = useState(0);
    useEffect(() => {
      const delay =
        step === 0             ? 700  :
        step <= nArcs          ? 820  :
        step === nArcs + 1     ? 2200 :
        500;
      const t = setTimeout(
        () => setStep(s => (s >= nArcs + 2 ? 0 : s + 1)),
        delay,
      );
      return () => clearTimeout(t);
    }, [step]);

    const numArcs = Math.min(step, nArcs);

    return (
      <svg className="integer-animation-book-svg" viewBox={`0 0 490 ${svgH}`} width="100%" xmlns="http://www.w3.org/2000/svg">
        {rows.map((label, i) => (
          <g key={i}>
            <rect x="12" y={rowY(i) - 18} width="374" height="34" rx="6"
              fill={rowBg} stroke={rowBorder} strokeWidth="1"/>
            <text x="28" y={rowY(i) + 7} fontSize="14" fontFamily="monospace"
              fill={rowColor} letterSpacing="0.5">{label}</text>
          </g>
        ))}

        {Array.from({ length: numArcs }, (_, i) => {
          const y1 = rowY(i);
          const y2 = rowY(i + 1);
          return (
            <g key={`arc${i}`}>
              <path
                d={`M ${rightX},${y1} C ${arcOutX},${y1+20} ${arcOutX},${y2-20} ${rightX},${y2}`}
                fill="none" stroke={arcStroke} strokeWidth="2.2" strokeLinecap="round"/>
              <path
                d={`M ${rightX-6},${y2-10} L ${rightX},${y2} L ${rightX+6},${y2-10}`}
                fill="none" stroke={arcStroke} strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round"/>
              <text x={arcOutX + 10} y={(y1 + y2) / 2 + 5}
                fill={arcLabel_color} fontSize="12" fontFamily="sans-serif" fontWeight="bold">
                {arcLabel}
              </text>
            </g>
          );
        })}

        <g>
          <rect x="12" y={rowY(rows.length) + 4} width="466" height="44" rx="8"
            fill="#0f172a50" strokeWidth="2">
            <animate attributeName="stroke"
              values={`${conclusionColor1}70;${conclusionColor1}bb;${conclusionColor1}70`}
              dur="5s" repeatCount="indefinite"/>
            <animate attributeName="fill-opacity" values="0.25;0.45;0.25" dur="5s" repeatCount="indefinite"/>
          </rect>
          <text x="245" y={rowY(rows.length) + 27} textAnchor="middle"
            fontSize="12.5" fontFamily="sans-serif" fontWeight="bold">
            <animate attributeName="fill"
              values={`${conclusionColor1};${conclusionColor2};${conclusionColor1}`}
              dur="5s" repeatCount="indefinite"/>
            {conclusionText}
          </text>
        </g>
      </svg>
    );
  };
};

const PosTimesPosPatternSVG = makePatternSVG(
  ["1 \u00d7 3 = 3", "2 \u00d7 3 = 6", "3 \u00d7 3 = 9", "4 \u00d7 3 = 12"],
  "+3",
  "#4ade80", "#14532d40", "#16a34a50",
  "#4ade80cc", "#4ade80",
  "#4ade80", "#86efac",
);

const PosTimesNegPatternSVG = makePatternSVG(
  ["1 \u00d7 (\u22123) = \u22123", "2 \u00d7 (\u22123) = \u22126",
   "3 \u00d7 (\u22123) = \u22129", "4 \u00d7 (\u22123) = \u221212"],
  "\u22123",
  "#fb923c", "#431a0540", "#c2410c50",
  "#fb923ccc", "#fb923c",
  "#fb923c", "#fdba74",
);

const NegTimesPosPatternSVG = ({ conclusionText }: { conclusionText: string }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const delay =
      step === 0 ? 700  :
      step === 4 ? 1000 :
      step === 7 ? 3200 :
      step === 8 ? 500  :
      860;
    const t = setTimeout(() => setStep(s => (s >= 8 ? 0 : s + 1)), delay);
    return () => clearTimeout(t);
  }, [step]);

  const rows = [
    { label: "3 \u00d7 2 = 6",       isNegPos: false },
    { label: "2 \u00d7 2 = 4",       isNegPos: false },
    { label: "1 \u00d7 2 = 2",       isNegPos: false },
    { label: "0 \u00d7 2 = 0",       isNegPos: false },
    { label: "(\u22121) \u00d7 2 = \u22122", isNegPos: true  },
    { label: "(\u22122) \u00d7 2 = \u22124", isNegPos: true  },
    { label: "(\u22123) \u00d7 2 = \u22126", isNegPos: true  },
  ];

  const rowY    = (i: number) => 48 + i * 52;
  const rightX  = 390;
  const arcOutX = 446;
  const numArcs = Math.min(step, 6);

  return (
    <svg className="integer-animation-book-svg" viewBox="0 0 490 490" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="10" y={rowY(4) - 22} width="388" height={52 * 3 + 18}
        rx="8" fill="#450a0a18" stroke="#dc262630" strokeWidth="1"
      />

      {rows.map((row, i) => {
        const y    = rowY(i);
        const isNP = row.isNegPos;
        return (
          <g key={i}>
            <rect
              x="12" y={y - 17} width="374" height="34" rx="6"
              fill={isNP ? "#450a0a50" : "#0f172a80"}
              stroke={isNP ? "#dc262660" : "#ffffff15"}
              strokeWidth="1"
            />
            <text x="28" y={y + 7} fontSize="14" fontFamily="monospace"
              fill={isNP ? "#f87171" : "#e2e8f0"} letterSpacing="0.5">
              {row.label}
            </text>
          </g>
        );
      })}

      {Array.from({ length: numArcs }, (_, i) => {
        const y1       = rowY(i);
        const y2       = rowY(i + 1);
        const isNPArc  = i >= 3;
        const stroke   = isNPArc ? "#f87171dd" : "#64748b60";
        const lbl      = isNPArc ? "#f87171"   : "#475569";
        const sw       = isNPArc ? 2.2 : 1.4;
        const dash     = isNPArc ? undefined : "5 3";
        return (
          <g key={`arc${i}`}>
            <path
              d={`M ${rightX},${y1} C ${arcOutX},${y1 + 20} ${arcOutX},${y2 - 20} ${rightX},${y2}`}
              fill="none" stroke={stroke} strokeWidth={sw} strokeDasharray={dash}
            />
            <path
              d={`M ${rightX - 6},${y2 - 10} L ${rightX},${y2} L ${rightX + 6},${y2 - 10}`}
              fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
            />
            <text x={arcOutX + 10} y={(y1 + y2) / 2 + 5}
              fill={lbl} fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              -1
            </text>
          </g>
        );
      })}

      <g>
        <rect
          x="12" y={rowY(7) + 6} width="466" height="44" rx="8"
          fill="#450a0a50" strokeWidth="2"
        >
          <animate attributeName="stroke" values="#dc262670;#f87171aa;#dc262670" dur="5s" repeatCount="indefinite"/>
          <animate attributeName="fill-opacity" values="0.25;0.4;0.25" dur="5s" repeatCount="indefinite"/>
        </rect>
        <text x="245" y={rowY(7) + 29} textAnchor="middle"
          fontSize="12.5" fontFamily="sans-serif" fontWeight="bold">
          <animate attributeName="fill" values="#f87171;#fca5a5;#ef4444;#f87171" dur="5s" repeatCount="indefinite"/>
          {conclusionText}
        </text>
      </g>
    </svg>
  );
};

const NegTimesNegPatternSVG = ({
  line1,
  line2,
}: {
  line1: string;
  line2: string;
}) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const delay =
      step === 0 ? 700  :
      step === 3 ? 1000 :
      step === 6 ? 700  :
      step === 7 ? 3200 :
      step === 8 ? 500  :
      860;
    const t = setTimeout(() => setStep(s => (s >= 8 ? 0 : s + 1)), delay);
    return () => clearTimeout(t);
  }, [step]);

  const rows = [
    { label: "-1 \u00d7 2 = -2",    isNegNeg: false },
    { label: "-1 \u00d7 1 = -1",    isNegNeg: false },
    { label: "-1 \u00d7 0 =  0",    isNegNeg: false },
    { label: "-1 \u00d7 (\u22121) = 1",  isNegNeg: true  },
    { label: "-1 \u00d7 (\u22122) = 2",  isNegNeg: true  },
    { label: "-1 \u00d7 (\u22123) = 3",  isNegNeg: true  },
  ];

  const rowY    = (i: number) => 48 + i * 56;
  const rightX  = 390;
  const arcOutX = 446;
  const numArcs = Math.min(step, 5);

  return (
    <svg className="integer-animation-book-svg" viewBox="0 0 490 452" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="10" y={rowY(3) - 22} width="388" height={56 * 3 + 18}
        rx="8" fill="#78350f18" stroke="#d9770630" strokeWidth="1"
      />

      {rows.map((row, i) => {
        const y    = rowY(i);
        const isNN = row.isNegNeg;
        return (
          <g key={i}>
            <rect
              x="12" y={y - 17} width="374" height="34" rx="6"
              fill={isNN ? "#78350f50" : "#0f172a80"}
              stroke={isNN ? "#d9770660" : "#ffffff15"}
              strokeWidth="1"
            />
            <text x="28" y={y + 7} fontSize="14" fontFamily="monospace"
              fill={isNN ? "#FDE047" : "#e2e8f0"} letterSpacing="0.5">
              {row.label}
            </text>
          </g>
        );
      })}

      {Array.from({ length: numArcs }, (_, i) => {
        const y1      = rowY(i);
        const y2      = rowY(i + 1);
        const isNNArc = i >= 2;
        const stroke  = isNNArc ? "#f59e0bdd" : "#64748b60";
        const lbl     = isNNArc ? "#FBBF24"   : "#475569";
        const sw      = isNNArc ? 2.2 : 1.4;
        const dash    = isNNArc ? undefined : "5 3";

        return (
          <g key={`arc${i}`}>
            <path
              d={`M ${rightX},${y1} C ${arcOutX},${y1 + 20} ${arcOutX},${y2 - 20} ${rightX},${y2}`}
              fill="none" stroke={stroke} strokeWidth={sw} strokeDasharray={dash}
            />
            <path
              d={`M ${rightX - 6},${y2 - 10} L ${rightX},${y2} L ${rightX + 6},${y2 - 10}`}
              fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
            />
            <text
              x={arcOutX + 10} y={(y1 + y2) / 2 + 5}
              fill={lbl} fontSize="12" fontFamily="sans-serif" fontWeight="bold"
            >+1</text>
          </g>
        );
      })}

      <g>
        <rect
          x="12" y={rowY(6) + 6} width="466" height="50" rx="8"
          fill="#14532d50" strokeWidth="2"
        >
          <animate attributeName="stroke" values="#16a34a70;#4ade80aa;#16a34a70" dur="5s" repeatCount="indefinite"/>
          <animate attributeName="fill-opacity" values="0.25;0.4;0.25" dur="5s" repeatCount="indefinite"/>
        </rect>
        <text x="245" y={rowY(6) + 27} textAnchor="middle"
          fontSize="12.5" fontFamily="sans-serif" fontWeight="bold">
          <animate attributeName="fill" values="#4ade80;#86efac;#22c55e;#4ade80" dur="5s" repeatCount="indefinite"/>
          {line1}
        </text>
        <text x="245" y={rowY(6) + 44} textAnchor="middle"
          fontSize="12.5" fontFamily="sans-serif" fontWeight="bold">
          <animate attributeName="fill" values="#86efac;#4ade80;#bbf7d0;#86efac" dur="5s" repeatCount="indefinite"/>
          {line2}
        </text>
      </g>
    </svg>
  );
};

const PerkalianBilanganBulatPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [expandedSections, setExpandedSections] = useState<string[]>(["intro", "positifPositif", "positifNegatif", "negatifNegatif", "nolSatu", "contoh", "sifatPerkalian", "kesimpulan"]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const translations = {
    id: {
      title: "PERKALIAN BILANGAN BULAT",
      subtitle: "Kelas 7 - Bilangan Bulat - Materi Matematika",
      svgPosPos: "Setiap faktor +1 \u2192 hasil naik +3  \u2234 (+) \u00d7 (+) = (+) \u2713",
      svgPosNeg: "Setiap faktor +1 \u2192 hasil turun \u22123  \u2234 (+) \u00d7 (\u2212) = (\u2212) \u2713",
      svgNegPos: "Setiap faktor \u22121 \u2192 hasil turun \u22122  \u2234 (\u2212) \u00d7 (+) = (\u2212) \u2713",
      svgNegNeg1: "Pola selalu +1 ke bawah \u2192 ketika faktor pengali menjadi negatif,",
      svgNegNeg2: "hasilnya menjadi positif! \u2234 (\u2212) \u00d7 (\u2212) = (+) \u2713",
      secIntroTitle: "Memahami Makna Perkalian",
      secPosPosTitle: "Positif \u00d7 Positif = Positif",
      secPosNegTitle: "Positif \u00d7 Negatif = Negatif",
      secNegPosTitle: "Negatif \u00d7 Positif = Negatif",
      secNolSatuTitle: "Perkalian dengan 0 dan 1",
      secContohTitle: "Contoh Soal dan Pembahasan",
      secSifatTitle: "Sifat-Sifat Perkalian Bilangan Bulat",
      secKesimpulanTitle: "Kesimpulan & Tips Perkalian Bilangan Bulat",
      introP: "Sebelum masuk ke perkalian bilangan bulat, yuk kita ingat lagi arti perkalian yang sudah dipelajari sejak SD.",
      introBold: "Perkalian adalah penjumlahan berulang!",
      basicConceptTitle: "Konsep Dasar Perkalian:",
      desc2x3: "artinya ada",
      desc2x3Bold: "dua buah tigaan",
      desc4x5Bold: "empat buah limaan",
      rememberTitle: "Ingat!",
      rememberBody: "artinya",
      rememberBody2: "ditambahkan sebanyak",
      rememberBody3: "kali, BUKAN sebaliknya! Jadi",
      rememberBody4: "bukan",
      posPosIntro: "Ini adalah kasus paling mudah dan sudah kamu kenal sejak SD. Karena perkalian adalah",
      posPosIntroBold: "penjumlahan berulang",
      posPosIntroC: ", hasil positif dikali positif sudah pasti positif.",
      posPosPatternTitle: "Perhatikan polanya (mengalikan dengan 3):",
      posPosG1: "(satu buah 3)",
      posPosG2: "(dua buah 3)",
      posPosG3: "(tiga buah 3)",
      posPosG4: "(empat buah 3)",
      conclusionLabel: "Kesimpulan:",
      katexPosPos: "(+) \\times (+) = (+)",
      logicTitle: "Logika Sederhana:",
      posPosLogic: "Jika kamu punya",
      posPosLogic2: "kelompok yang masing-masing berisi",
      posPosLogic3: "benda, totalnya selalu",
      posPosLogic4: "benda \u2014 tidak pernah negatif!",
      posNegIntro: "Dengan konsep penjumlahan berulang, kita bisa menghitung perkalian bilangan positif dengan negatif:",
      posNegPatternTitle: "Perhatikan polanya:",
      posNegG1: "(satu buah -3)",
      posNegG2: "(dua buah -3)",
      posNegG3: "(tiga buah -3)",
      posNegG4: "(empat buah -3)",
      katexPosNeg: "(+) \\times (-) = (-)",
      negPosIntro: "Bagaimana jika bilangan",
      negPosIntroB: "negatif",
      negPosIntroC: "dikalikan dengan bilangan",
      negPosIntroD: "positif",
      negPosIntroE: "? Perhatikan pola berikut \u2014 setiap kali faktor pertama turun 1 (menjadi negatif), hasilnya pun terus turun!",
      negPosPatternLabel: "(\u2212) \u00d7 (+) \u2014 pola turun:",
      katexNegPos: "(-) \\times (+) = (-)",
      negNegTitle: "Negatif \u00d7 Negatif = Positif",
      negNegDesc: "Ikuti busur",
      negNegDescB: "ke bawah \u2014 setiap kali faktor pertama turun 1 (menjadi negatif), hasilnya justru",
      negNegDescC: "naik menjadi positif",
      negNegDescD: "! Busur redup = pola awal, busur terang = wilayah negatif \u00d7 negatif.",
      katexNegNeg: "(-) \\times (-) = (+)",
      easyMemoBold: "Cara Mudah Mengingat:",
      easyMemoText: "Bayangkan tanda negatif seperti \"berbalik arah\". Satu negatif membalik ke arah negatif, tapi dua negatif membalik dua kali sehingga kembali ke arah positif!",
      mulBy0Title: "Perkalian dengan 0:",
      mulBy0Desc: "Bilangan apapun jika dikalikan dengan 0, hasilnya selalu 0. Logikanya? Jika kamu punya 0 kelompok dari suatu benda, ya tidak ada benda sama sekali!",
      mulBy1Title: "Perkalian dengan 1 (Elemen Identitas):",
      mulBy1DescA: "Bilangan apapun jika dikalikan dengan 1, hasilnya adalah bilangan itu sendiri. Angka 1 disebut",
      identityTerm: "elemen identitas",
      mulBy1DescB: "perkalian.",
      signRuleSummaryTitle: "Ringkasan Aturan Tanda Perkalian:",
      thNum1: "Bilangan 1",
      thNum2: "Bilangan 2",
      thResult: "Hasil",
      tdPositive: "Positif (+)",
      tdNegative: "Negatif (-)",
      badgeEasy: "MUDAH",
      badgeMedium: "SEDANG",
      badgeHard: "SULIT",
      badgeBonus: "BONUS",
      ex1: "Contoh 1",
      ex2: "Contoh 2",
      ex3: "Contoh 3: Soal Cerita",
      ex4: "Contoh 4: Operasi Gabungan",
      exQLabel: "Hitunglah hasil perkalian berikut:",
      solutionLabel: "PEMBAHASAN:",
      ruleLabel: "Aturan:",
      rulePosNeg: "Positif x Negatif = Negatif",
      ruleNegPos: "Negatif x Positif = Negatif",
      ruleNegNeg: "Negatif x Negatif = Positif",
      answerLabel: "Jawaban:",
      step1: "Langkah 1:",
      step2: "Langkah 2:",
      ex2aS1: "Hitung yang dalam kurung dulu.",
      ex2aS2: "Kalikan hasilnya dengan 9.",
      ex2bS1: "Hitung penjumlahan dalam kurung.",
      ex2bS2: "Kalikan hasilnya dengan 12.",
      ex2cS1: "Hitung perkalian dalam kurung.",
      ex2cS2: "Kalikan hasilnya dengan -8. (Negatif x Negatif = Positif)",
      ex3Q: "Suhu udara di puncak sebuah gunung pada sore hari adalah 18\u00b0C. Setiap 2 jam, suhu turun 4\u00b0C. Tentukan suhu di puncak gunung tersebut setelah 10 jam!",
      ex3S1: "Tentukan berapa kali suhu turun dalam 10 jam.",
      ex3S2: "Hitung total penurunan suhu. Suhu turun artinya perubahan negatif!",
      ex3S3: "Hitung suhu akhir dengan menambahkan perubahan suhu ke suhu awal.",
      ex3DropsLabel: "Jumlah penurunan:",
      katexEx3Drops: "\\frac{10}{2} = 5",
      ex3TotalLabel: "Total penurunan:",
      katexEx3Total: "5 \\times (-4) = -20\\,\\mathrm{^\\circ C}",
      ex3FinalLabel: "Suhu akhir:",
      katexEx3Final: "18 + (-20) = 18 - 20 = -2\\,\\mathrm{^\\circ C}",
      step3: "Langkah 3:",
      ex3Answer: "Jadi, suhu di puncak gunung setelah 10 jam adalah",
      ex4QLabel: "Hitunglah:",
      ex4QAnd: "dan",
      prop1Title: "1. Sifat Komutatif (Pertukaran)",
      prop1Desc: "Urutan faktor dalam perkalian tidak mempengaruhi hasil. Menukar posisi kedua bilangan tidak mengubah hasilnya.",
      prop2Title: "2. Unsur Identitas Perkalian",
      prop2DescA: "Bilangan",
      prop2DescB: "adalah unsur identitas perkalian. Apapun bilangan yang dikalikan dengan 1, hasilnya adalah bilangan itu sendiri.",
      prop3Title: "3. Sifat Asosiatif (Pengelompokan)",
      prop3Desc: "Cara mengelompokkan tiga bilangan yang dikalikan tidak mempengaruhi hasil akhirnya.",
      exampleLabel: "Contoh:",
      prop4Title: "4. Sifat Tertutup",
      prop4Desc: "Hasil perkalian dua bilangan bulat selalu berupa bilangan bulat juga. Perkalian tidak pernah menghasilkan bilangan di luar himpunan bilangan bulat.",
      katexClosure: "a, b \\in \\mathbb{Z} \\Longrightarrow a \\times b \\in \\mathbb{Z}",
      signRuleConcTitle: "Kesimpulan Aturan Tanda:",
      memoBold: "Cara mudah mengingat:",
      memoText: "Tanda sama \u2192 positif \u00a0|\u00a0 Tanda beda \u2192 negatif",
      propSummaryTitle: "Ringkasan Sifat-Sifat:",
      commLabel: "Komutatif:",
      identLabel: "Identitas:",
      assocLabel: "Asosiatif:",
      closureLabel: "Tertutup:",
      closureDesc: "Hasil perkalian bilangan bulat selalu bilangan bulat",
      tipsSectionTitle: "Tips Cepat Mengerjakan Soal:",
      tip1Bold: "Hitung nilai mutlaknya dulu",
      tip1Body: ", baru tentukan tandanya. Misalnya \u00a0\u22126 \u00d7 \u22127\u00a0: nilai mutlak = 42, tanda: (\u2212)\u00d7(\u2212) = (+), jadi hasilnya 42.",
      tip2Bold: "Kerjakan kurung terdalam dahulu",
      tip2Body: "pada perkalian bertingkat, baru lanjutkan ke luar.",
      tip3Bold: "Hitung jumlah tanda negatif",
      tip3Body: ": genap \u2192 hasil positif, ganjil \u2192 hasil negatif. Contoh: (\u22121)\u00d7(\u22122)\u00d7(\u22123) = \u22126 (3 tanda negatif = ganjil \u2192 negatif).",
      tip4Bold: "Gunakan sifat komutatif",
      tip4Body: "untuk mempermudah perhitungan. Susun ulang urutan faktor agar lebih mudah dikalikan.",
      summaryTitle: "\u00d7\ufe0f RANGKUMAN LENGKAP",
      summarySubtitle: "Perkalian Bilangan Bulat \u2014 Kelas 7",
      sum1Title: "Aturan Tanda Perkalian \u2014 Hafal Ini!",
      quickFormulaLabel: "\ud83d\udd11 Rumus Cepat:",
      qfSameWord: "Tanda",
      qfSame: "SAMA",
      qfPosResult: "\u2192 hasil",
      qfPos: "POSITIF",
      qfDiffSep: "\u00a0|\u00a0 Tanda",
      qfDiff: "BERBEDA",
      qfNegResult: "\u2192 hasil",
      qfNeg: "NEGATIF",
      sum2Title: "Sifat-Sifat Perkalian Bilangan Bulat",
      sum3Title: "Tips & Trik Jitu Perkalian",
      trickSameSign: "Tanda sama = positif, tanda beda = negatif",
      trickSameSignDetail: "Ini adalah satu-satunya aturan tanda yang perlu kamu hafal. Semua variasi kasus tercakup oleh aturan sederhana ini!",
      trickCountNeg: "Hitung tanda negatif dalam perkalian berantai",
      trickCountNegDetail: "Jumlah tanda negatif genap \u2192 hasil positif. Jumlah ganjil \u2192 hasil negatif. Contoh: (\u22122)\u00d7(\u22123)\u00d7(\u22124) = 3 negatif (ganjil) \u2192 hasil negatif.",
      trickDistrib: "Pecah perkalian besar dengan distributif",
      trickDistribDetail: "Hitung 7 \u00d7 (\u221218) dengan cara 7 \u00d7 (\u221220 + 2) = 7\u00d7(\u221220) + 7\u00d72 = \u2212140 + 14 = \u2212126. Lebih mudah!",
      trickVerify: "Cek dengan perkalian terbalik",
      trickVerifyDetail: "Jika a \u00d7 b = c, maka c \u00f7 b harus = a. Gunakan ini untuk verifikasi jawaban perkalianmu.",
      conclusionFinal: "KESIMPULAN",
      conclusionBody: "Perkalian bilangan bulat hanya punya",
      conclusionBodyB: "satu aturan emas",
      conclusionBodyC: ": tanda sama menghasilkan positif, tanda berbeda menghasilkan negatif. Dengan sifat",
      conclusionBodyD: "komutatif, asosiatif, dan distributif",
      conclusionBodyE: ", perkalian bilangan bulat sebesar apapun bisa diselesaikan dengan cepat dan sistematis!",
      tags: ["Tanda Sama = +", "Tanda Beda = \u2212", "Genap Negatif = +", "Komutatif", "Distributif"],
      nextLabel: "\ud83d\ude80 Selanjutnya: Pembagian Bilangan Bulat!",
      prevBtn: "\u2190 Pengurangan",
      backBtn: "Kembali ke Menu",
      propKomutatif: "Komutatif",
      propAsosiatif: "Asosiatif",
      propDistributif: "Distributif",
      propIdentitas: "Identitas",
      propNol: "Nol",
    },
    en: {
      title: "MULTIPLICATION OF INTEGERS",
      subtitle: "Grade 7 - Integers - Mathematics",
      svgPosPos: "Each factor +1 \u2192 result rises +3  \u2234 (+) \u00d7 (+) = (+) \u2713",
      svgPosNeg: "Each factor +1 \u2192 result falls \u22123  \u2234 (+) \u00d7 (\u2212) = (\u2212) \u2713",
      svgNegPos: "Each factor \u22121 \u2192 result falls \u22122  \u2234 (\u2212) \u00d7 (+) = (\u2212) \u2713",
      svgNegNeg1: "The pattern goes down by +1 each time \u2192 when the multiplier becomes negative,",
      svgNegNeg2: "the result becomes positive! \u2234 (\u2212) \u00d7 (\u2212) = (+) \u2713",
      secIntroTitle: "Understanding Multiplication",
      secPosPosTitle: "Positive \u00d7 Positive = Positive",
      secPosNegTitle: "Positive \u00d7 Negative = Negative",
      secNegPosTitle: "Negative \u00d7 Positive = Negative",
      secNolSatuTitle: "Multiplication by 0 and 1",
      secContohTitle: "Worked Examples",
      secSifatTitle: "Properties of Integer Multiplication",
      secKesimpulanTitle: "Conclusion & Tips for Integer Multiplication",
      introP: "Before diving into integer multiplication, let's recall the meaning of multiplication you've already learned.",
      introBold: "Multiplication is repeated addition!",
      basicConceptTitle: "Basic Concept of Multiplication:",
      desc2x3: "means",
      desc2x3Bold: "two groups of three",
      desc4x5Bold: "four groups of five",
      rememberTitle: "Remember!",
      rememberBody: "means",
      rememberBody2: "added",
      rememberBody3: "times, NOT the other way around! So",
      rememberBody4: "not",
      posPosIntro: "This is the easiest case and one you already know from primary school. Since multiplication is",
      posPosIntroBold: "repeated addition",
      posPosIntroC: ", the product of two positive numbers is always positive.",
      posPosPatternTitle: "Observe the pattern (multiplying by 3):",
      posPosG1: "(one group of 3)",
      posPosG2: "(two groups of 3)",
      posPosG3: "(three groups of 3)",
      posPosG4: "(four groups of 3)",
      conclusionLabel: "Conclusion:",
      katexPosPos: "(+) \\times (+) = (+)",
      logicTitle: "Simple Logic:",
      posPosLogic: "If you have",
      posPosLogic2: "groups each containing",
      posPosLogic3: "objects, the total is always",
      posPosLogic4: "objects \u2014 never negative!",
      posNegIntro: "Using the concept of repeated addition, we can calculate the product of a positive and a negative number:",
      posNegPatternTitle: "Observe the pattern:",
      posNegG1: "(one group of -3)",
      posNegG2: "(two groups of -3)",
      posNegG3: "(three groups of -3)",
      posNegG4: "(four groups of -3)",
      katexPosNeg: "(+) \\times (-) = (-)",
      negPosIntro: "What happens when a",
      negPosIntroB: "negative",
      negPosIntroC: "number is multiplied by a",
      negPosIntroD: "positive",
      negPosIntroE: "number? Observe the pattern below \u2014 each time the first factor decreases by 1 (becoming negative), the result keeps decreasing!",
      negPosPatternLabel: "(\u2212) \u00d7 (+) \u2014 decreasing pattern:",
      katexNegPos: "(-) \\times (+) = (-)",
      negNegTitle: "Negative \u00d7 Negative = Positive",
      negNegDesc: "Follow the arcs of",
      negNegDescB: "downward \u2014 each time the first factor decreases by 1 (becoming negative), the result",
      negNegDescC: "rises and becomes positive",
      negNegDescD: "! Dim arcs = initial pattern, bright arcs = negative \u00d7 negative region.",
      katexNegNeg: "(-) \\times (-) = (+)",
      easyMemoBold: "Easy Way to Remember:",
      easyMemoText: "Think of a negative sign as \"reversing direction\". One negative reverses to the negative direction, but two negatives reverse twice and return to the positive direction!",
      mulBy0Title: "Multiplication by 0:",
      mulBy0Desc: "Any number multiplied by 0 always gives 0. The logic? If you have 0 groups of something, there is nothing at all!",
      mulBy1Title: "Multiplication by 1 (Identity Element):",
      mulBy1DescA: "Any number multiplied by 1 gives that number itself. The number 1 is called the",
      identityTerm: "identity element",
      mulBy1DescB: "for multiplication.",
      signRuleSummaryTitle: "Multiplication Sign Rules \u2014 Summary:",
      thNum1: "Number 1",
      thNum2: "Number 2",
      thResult: "Result",
      tdPositive: "Positive (+)",
      tdNegative: "Negative (-)",
      badgeEasy: "Easy",
      badgeMedium: "Medium",
      badgeHard: "Hard",
      badgeBonus: "BONUS",
      ex1: "Example 1",
      ex2: "Example 2",
      ex3: "Example 3: Word Problem",
      ex4: "Example 4: Combined Operations",
      exQLabel: "Calculate the following products:",
      solutionLabel: "SOLUTION:",
      ruleLabel: "Rule:",
      rulePosNeg: "Positive \u00d7 Negative = Negative",
      ruleNegPos: "Negative \u00d7 Positive = Negative",
      ruleNegNeg: "Negative \u00d7 Negative = Positive",
      answerLabel: "Answer:",
      step1: "Step 1:",
      step2: "Step 2:",
      ex2aS1: "Calculate the bracket first.",
      ex2aS2: "Multiply the result by 9.",
      ex2bS1: "Calculate the addition inside the bracket.",
      ex2bS2: "Multiply the result by 12.",
      ex2cS1: "Calculate the multiplication inside the bracket.",
      ex2cS2: "Multiply the result by \u22128. (Negative \u00d7 Negative = Positive)",
      ex3Q: "The temperature at a mountain summit in the afternoon is 18\u00b0C. Every 2 hours the temperature drops 4\u00b0C. Find the temperature at the summit after 10 hours!",
      ex3S1: "Find how many times the temperature drops in 10 hours.",
      ex3S2: "Calculate the total temperature drop. A drop means a negative change!",
      ex3S3: "Calculate the final temperature by adding the change to the initial temperature.",
      ex3DropsLabel: "Number of drops:",
      katexEx3Drops: "\\frac{10}{2} = 5",
      ex3TotalLabel: "Total temperature drop:",
      katexEx3Total: "5 \\times (-4) = -20\\,\\mathrm{^\\circ C}",
      ex3FinalLabel: "Final temperature:",
      katexEx3Final: "18 + (-20) = 18 - 20 = -2\\,\\mathrm{^\\circ C}",
      step3: "Step 3:",
      ex3Answer: "Therefore, the mountain temperature after 10 hours is",
      ex4QLabel: "Calculate:",
      ex4QAnd: "and",
      prop1Title: "1. Commutative Property",
      prop1Desc: "The order of factors in multiplication does not affect the result. Swapping the positions of the two numbers does not change the product.",
      prop2Title: "2. Multiplicative Identity",
      prop2DescA: "The number",
      prop2DescB: "is the multiplicative identity. Any number multiplied by 1 gives that number itself.",
      prop3Title: "3. Associative Property",
      prop3Desc: "The way three numbers are grouped for multiplication does not affect the final result.",
      exampleLabel: "Example:",
      prop4Title: "4. Closure Property",
      prop4Desc: "The product of two integers is always an integer. Multiplication never produces a number outside the set of integers.",
      katexClosure: "a, b \\in \\mathbb{Z} \\Longrightarrow a \\times b \\in \\mathbb{Z}",
      signRuleConcTitle: "Sign Rule Summary:",
      memoBold: "Easy way to remember:",
      memoText: "Same sign \u2192 positive \u00a0|\u00a0 Different signs \u2192 negative",
      propSummaryTitle: "Properties Summary:",
      commLabel: "Commutative:",
      identLabel: "Identity:",
      assocLabel: "Associative:",
      closureLabel: "Closure:",
      closureDesc: "The product of integers is always an integer",
      tipsSectionTitle: "Quick Problem-Solving Tips:",
      tip1Bold: "Calculate the absolute value first",
      tip1Body: ", then determine the sign. For example \u00a0(\u22126) \u00d7 (\u22127)\u00a0: absolute value = 42, sign: (\u2212)\u00d7(\u2212) = (+), so the answer is 42.",
      tip2Bold: "Work out the innermost bracket first",
      tip2Body: "in chained multiplication, then work outward.",
      tip3Bold: "Count the number of negative signs",
      tip3Body: ": even \u2192 positive result, odd \u2192 negative result. Example: (\u22121)\u00d7(\u22122)\u00d7(\u22123) = \u22126 (3 negative signs = odd \u2192 negative).",
      tip4Bold: "Use the commutative property",
      tip4Body: "to simplify calculations. Rearrange the order of factors for easier multiplication.",
      summaryTitle: "\u00d7\ufe0f COMPLETE SUMMARY",
      summarySubtitle: "Integer Multiplication \u2014 Grade 7",
      sum1Title: "Multiplication Sign Rules \u2014 Memorise These!",
      quickFormulaLabel: "\ud83d\udd11 Quick Formula:",
      qfSameWord: "Sign",
      qfSame: "SAME",
      qfPosResult: "\u2192 result",
      qfPos: "POSITIVE",
      qfDiffSep: "\u00a0|\u00a0 Sign",
      qfDiff: "DIFFERENT",
      qfNegResult: "\u2192 result",
      qfNeg: "NEGATIVE",
      sum2Title: "Properties of Integer Multiplication",
      sum3Title: "Smart Tips & Tricks for Multiplication",
      trickSameSign: "Same sign = positive, different signs = negative",
      trickSameSignDetail: "This is the only sign rule you need to memorise. All possible cases are covered by this one simple rule!",
      trickCountNeg: "Count negative signs in chained multiplication",
      trickCountNegDetail: "Even number of negative signs \u2192 positive result. Odd number \u2192 negative result. Example: (\u22122)\u00d7(\u22123)\u00d7(\u22124) = 3 negatives (odd) \u2192 negative result.",
      trickDistrib: "Break large products using the distributive property",
      trickDistribDetail: "Calculate 7 \u00d7 (\u221218) as 7 \u00d7 (\u221220 + 2) = 7\u00d7(\u221220) + 7\u00d72 = \u2212140 + 14 = \u2212126. Much easier!",
      trickVerify: "Verify with reverse multiplication",
      trickVerifyDetail: "If a \u00d7 b = c, then c \u00f7 b must equal a. Use this to check your multiplication answers.",
      conclusionFinal: "CONCLUSION",
      conclusionBody: "Integer multiplication has only",
      conclusionBodyB: "one golden rule",
      conclusionBodyC: ": same signs give a positive result, different signs give a negative result. Using the",
      conclusionBodyD: "commutative, associative, and distributive properties",
      conclusionBodyE: ", any integer multiplication can be solved quickly and systematically!",
      tags: ["Same Sign = +", "Different Signs = \u2212", "Even Negatives = +", "Commutative", "Distributive"],
      nextLabel: "\ud83d\ude80 Next: Division of Integers!",
      prevBtn: "\u2190 Subtraction",
      backBtn: "Back to Menu",
      propKomutatif: "Commutative",
      propAsosiatif: "Associative",
      propDistributif: "Distributive",
      propIdentitas: "Identity",
      propNol: "Zero",
    },
    ja: {
      title: "\u6574\u6570\u306e\u4e57\u6cd5",
      subtitle: "\u4e2d\u5b661\u5e74 - \u6574\u6570 - \u6570\u5b66",
      svgPosPos: "\u5404\u56e0\u6570 +1 \u2192 \u7a4d\u306f +3 \u305a\u3064\u5897\u52a0  \u2234 (+) \u00d7 (+) = (+) \u2713",
      svgPosNeg: "\u5404\u56e0\u6570 +1 \u2192 \u7a4d\u306f \u22123 \u305a\u3064\u6e1b\u5c11  \u2234 (+) \u00d7 (\u2212) = (\u2212) \u2713",
      svgNegPos: "\u5404\u56e0\u6570 \u22121 \u2192 \u7a4d\u306f \u22122 \u305a\u3064\u6e1b\u5c11  \u2234 (\u2212) \u00d7 (+) = (\u2212) \u2713",
      svgNegNeg1: "\u30d1\u30bf\u30fc\u30f3\u306f\u5e38\u306b +1 \u305a\u3064\u4e0b\u304c\u308b \u2192 \u56e0\u6570\u304c\u8ca0\u306b\u306a\u308b\u3068\uff0c",
      svgNegNeg2: "\u7a4d\u306f\u6b63\u306b\u306a\u308b\uff01 \u2234 (\u2212) \u00d7 (\u2212) = (+) \u2713",
      secIntroTitle: "\u4e57\u6cd5\u306e\u610f\u5473\u3092\u7406\u89e3\u3059\u308b",
      secPosPosTitle: "\u6b63 \u00d7 \u6b63 = \u6b63",
      secPosNegTitle: "\u6b63 \u00d7 \u8ca0 = \u8ca0",
      secNegPosTitle: "\u8ca0 \u00d7 \u6b63 = \u8ca0",
      secNolSatuTitle: "0\u3068 1 \u306e\u4e57\u6cd5",
      secContohTitle: "\u4f8b\u984c\u3068\u89e3\u8aac",
      secSifatTitle: "\u6574\u6570\u306e\u4e57\u6cd5\u306e\u6027\u8cea",
      secKesimpulanTitle: "\u7d50\u8ad6\u3068\u6574\u6570\u4e57\u6cd5\u306e\u30b3\u30c4",
      introP: "\u6574\u6570\u306e\u4e57\u6cd5\u306b\u5165\u308b\u524d\u306b\u3001\u3053\u308c\u307e\u3067\u5b66\u3093\u3060\u4e57\u6cd5\u306e\u610f\u5473\u3092\u632f\u308a\u8fd4\u308a\u307e\u3057\u3087\u3046\u3002",
      introBold: "\u4e57\u6cd5\u306f\u7e70\u308a\u8fd4\u3057\u306e\u52a0\u6cd5\u3067\u3059\uff01",
      basicConceptTitle: "\u4e57\u6cd5\u306e\u57fa\u672c\u6982\u5ff5\uff1a",
      desc2x3: "\u306f",
      desc2x3Bold: "3 \u306e 2 \u3064\u5206",
      desc4x5Bold: "5 \u306e 4 \u3064\u5206",
      rememberTitle: "\u899a\u3048\u3088\u3046\uff01",
      rememberBody: "\u306f",
      rememberBody2: "\u3092",
      rememberBody3: "\u56de\u52a0\u3048\u308b\u3053\u3068\u3092\u610f\u5473\u3057\u307e\u3059\u3002\u9006\u3067\u306f\u3042\u308a\u307e\u305b\u3093\uff01\u3064\u307e\u308a",
      rememberBody4: "\u3067\u306f\u306a\u304f",
      posPosIntro: "\u3053\u308c\u306f\u6700\u3082\u7c21\u5358\u306a\u30b1\u30fc\u30b9\u3067\u3001\u5c0f\u5b66\u6821\u3067\u3059\u3067\u306b\u77e5\u3063\u3066\u3044\u307e\u3059\u3002\u4e57\u6cd5\u306f",
      posPosIntroBold: "\u7e70\u308a\u8fd4\u3057\u306e\u52a0\u6cd5",
      posPosIntroC: "\u306a\u306e\u3067\u3001\u6b63 \u00d7 \u6b63 \u306e\u7a4d\u306f\u5fc5\u305a\u6b63\u306b\u306a\u308a\u307e\u3059\u3002",
      posPosPatternTitle: "\u30d1\u30bf\u30fc\u30f3\u3092\u78ba\u8a8d\u3057\u3088\u3046\uff083 \u3092\u639b\u3051\u308b\uff09\uff1a",
      posPosG1: "\uff083 \u304c 1 \u3064\uff09",
      posPosG2: "\uff083 \u304c 2 \u3064\uff09",
      posPosG3: "\uff083 \u304c 3 \u3064\uff09",
      posPosG4: "\uff083 \u304c 4 \u3064\uff09",
      conclusionLabel: "\u7d50\u8ad6\uff1a",
      katexPosPos: "(+) \\times (+) = (+)",
      logicTitle: "\u7c21\u5358\u306a\u8ad6\u7406\uff1a",
      posPosLogic: "",
      posPosLogic2: "\u500b\u306e\u30b0\u30eb\u30fc\u30d7\u306b\u305d\u308c\u305e\u308c",
      posPosLogic3: "\u500b\u306e\u30e2\u30ce\u304c\u3042\u308c\u3070\u3001\u5408\u8a08\u306f\u5e38\u306b",
      posPosLogic4: "\u500b \u2014 \u6c7a\u3057\u3066\u8ca0\u306b\u306a\u308a\u307e\u305b\u3093\uff01",
      posNegIntro: "\u7e70\u308a\u8fd4\u3057\u306e\u52a0\u6cd5\u306e\u6982\u5ff5\u3092\u4f7f\u3063\u3066\u3001\u6b63\u6570\u3068\u8ca0\u6570\u306e\u7a4d\u3092\u8a08\u7b97\u3067\u304d\u307e\u3059\uff1a",
      posNegPatternTitle: "\u30d1\u30bf\u30fc\u30f3\u3092\u78ba\u8a8d\u3057\u3088\u3046\uff1a",
      posNegG1: "\uff08-3 \u304c 1 \u3064\uff09",
      posNegG2: "\uff08-3 \u304c 2 \u3064\uff09",
      posNegG3: "\uff08-3 \u304c 3 \u3064\uff09",
      posNegG4: "\uff08-3 \u304c 4 \u3064\uff09",
      katexPosNeg: "(+) \\times (-) = (-)",
      negPosIntro: "",
      negPosIntroB: "\u8ca0",
      negPosIntroC: "\u306e\u6570\u306b",
      negPosIntroD: "\u6b63",
      negPosIntroE: "\u306e\u6570\u3092\u639b\u3051\u308b\u3068\u3069\u3046\u306a\u308b\u3067\u3057\u3087\u3046\u304b\uff1f\u6b21\u306e\u30d1\u30bf\u30fc\u30f3\u3092\u78ba\u8a8d\u3057\u3066\u304f\u3060\u3055\u3044 \u2014 \u7b2c 1 \u56e0\u6570\u304c 1 \u6e1b\u308b\uff08\u8ca0\u306b\u306a\u308b\uff09\u305f\u3073\u306b\u7d50\u679c\u3082\u6e1b\u308a\u7d9a\u3051\u307e\u3059\uff01",
      negPosPatternLabel: "(\u2212) \u00d7 (+) \u2014 \u6e1b\u5c11\u30d1\u30bf\u30fc\u30f3\uff1a",
      katexNegPos: "(-) \\times (+) = (-)",
      negNegTitle: "\u8ca0 \u00d7 \u8ca0 = \u6b63",
      negNegDesc: "",
      negNegDescB: "\u306e\u30d6\u30b8\u3092\u4e0b\u306b\u305f\u3069\u308b\u3068 \u2014 \u7b2c 1 \u56e0\u6570\u304c 1 \u6e1b\u3063\u3066\u8ca0\u306b\u306a\u308b\u305f\u3073\u306b\u3001\u7a4d\u306f",
      negNegDescC: "\u6b63\u306b\u306a\u308a\u307e\u3059",
      negNegDescD: "\uff01\u8584\u3044\u5f27 = \u521d\u671f\u30d1\u30bf\u30fc\u30f3\u3001\u660e\u308b\u3044\u5f27 = \u8ca0 \u00d7 \u8ca0 \u306e\u9818\u57df\u3002",
      katexNegNeg: "(-) \\times (-) = (+)",
      easyMemoBold: "\u899a\u3048\u65b9\uff1a",
      easyMemoText: "\u8ca0\u306e\u7b26\u53f7\u3092\u300c\u65b9\u5411\u3092\u9006\u8ee2\u3059\u308b\u300d\u3068\u8003\u3048\u307e\u3057\u3087\u3046\u3002\u8ca0\u304c 1 \u3064\u3042\u308b\u3068\u8ca0\u65b9\u5411\u306b\u9006\u8ee2\u3057\u307e\u3059\u304c\u3001\u8ca0\u304c 2 \u3064\u3042\u308b\u3068 2 \u56de\u9006\u8ee2\u3057\u3066\u6b63\u306e\u65b9\u5411\u306b\u623b\u308a\u307e\u3059\uff01",
      mulBy0Title: "0 \u3092\u639b\u3051\u308b\uff1a",
      mulBy0Desc: "\u3069\u3093\u306a\u6570\u306b 0 \u3092\u639b\u3051\u3066\u3082\u7d50\u679c\u306f\u5e38\u306b 0 \u3067\u3059\u3002\u8ad6\u7406\u306f\uff1f0 \u500b\u306e\u30b0\u30eb\u30fc\u30d7\u304c\u3042\u308c\u3070\u3001\u4f55\u3082\u306a\u3044\u306e\u3067\u3059\uff01",
      mulBy1Title: "1 \u3092\u639b\u3051\u308b\uff08\u5358\u4f4d\u5143\uff09\uff1a",
      mulBy1DescA: "\u3069\u3093\u306a\u6570\u306b 1 \u3092\u639b\u3051\u3066\u3082\u305d\u306e\u6570\u81ea\u8eab\u306b\u306a\u308a\u307e\u3059\u3002\u6570 1 \u306f\u4e57\u6cd5\u306e",
      identityTerm: "\u5358\u4f4d\u5143",
      mulBy1DescB: "\u3068\u547c\u3070\u308c\u307e\u3059\u3002",
      signRuleSummaryTitle: "\u4e57\u6cd5\u306e\u7b26\u53f7\u898f\u5247\u307e\u3068\u3081\uff1a",
      thNum1: "\u6570 1",
      thNum2: "\u6570 2",
      thResult: "\u7d50\u679c",
      tdPositive: "\u6b63 (+)",
      tdNegative: "\u8ca0 (-)",
      badgeEasy: "\u57fa\u672c",
      badgeMedium: "\u6a19\u6e96",
      badgeHard: "\u767a\u5c55",
      badgeBonus: "\u30dc\u30fc\u30ca\u30b9",
      ex1: "\u4f8b\u984c 1",
      ex2: "\u4f8b\u984c 2",
      ex3: "\u4f8b\u984c 3\uff1a\u6587\u7ae0\u984c",
      ex4: "\u4f8b\u984c 4\uff1a\u8907\u5408\u6f14\u7b97",
      exQLabel: "\u6b21\u306e\u7a4d\u3092\u8a08\u7b97\u305b\u3088\uff1a",
      solutionLabel: "\u89e3\u8aac\uff1a",
      ruleLabel: "\u898f\u5247\uff1a",
      rulePosNeg: "\u6b63 \u00d7 \u8ca0 = \u8ca0",
      ruleNegPos: "\u8ca0 \u00d7 \u6b63 = \u8ca0",
      ruleNegNeg: "\u8ca0 \u00d7 \u8ca0 = \u6b63",
      answerLabel: "\u7b54\u3048\uff1a",
      step1: "\u624b\u9806 1\uff1a",
      step2: "\u624b\u9806 2\uff1a",
      ex2aS1: "\u307e\u305a\u62ec\u5f27\u306e\u4e2d\u3092\u8a08\u7b97\u3059\u308b\u3002",
      ex2aS2: "\u7d50\u679c\u306b 9 \u3092\u639b\u3051\u308b\u3002",
      ex2bS1: "\u62ec\u5f27\u5185\u306e\u52a0\u6cd5\u3092\u8a08\u7b97\u3059\u308b\u3002",
      ex2bS2: "\u7d50\u679c\u306b 12 \u3092\u639b\u3051\u308b\u3002",
      ex2cS1: "\u62ec\u5f27\u5185\u306e\u4e57\u6cd5\u3092\u8a08\u7b97\u3059\u308b\u3002",
      ex2cS2: "\u7d50\u679c\u306b \u22128 \u3092\u639b\u3051\u308b\u3002\uff08\u8ca0 \u00d7 \u8ca0 = \u6b63\uff09",
      ex3Q: "\u3042\u308b\u5c71\u306e\u5c71\u9802\u306e\u5348\u5f8c\u306e\u6c17\u6e29\u306f 18\u00b0C \u3067\u3059\u30022 \u6642\u9593\u3054\u3068\u306b\u6c17\u6e29\u304c 4\u00b0C \u4e0b\u304c\u308a\u307e\u3059\u300010 \u6642\u9593\u5f8c\u306e\u5c71\u9802\u306e\u6c17\u6e29\u3092\u6c42\u3081\u3088\uff01",
      ex3S1: "10 \u6642\u9593\u3067\u6c17\u6e29\u304c\u4f55\u56de\u4e0b\u304c\u308b\u304b\u6c42\u3081\u308b\u3002",
      ex3S2: "\u6c17\u6e29\u306e\u5408\u8a08\u4e0b\u964d\u91cf\u3092\u8a08\u7b97\u3059\u308b\u3002\u4e0b\u964d\u306f\u8ca0\u306e\u5909\u5316\u3092\u610f\u5473\u3059\u308b\uff01",
      ex3S3: "\u521d\u671f\u6c17\u6e29\u306b\u5909\u5316\u91cf\u3092\u52a0\u3048\u3066\u6700\u7d42\u6c17\u6e29\u3092\u8a08\u7b97\u3059\u308b\u3002",
      ex3DropsLabel: "\u6c17\u6e29\u304c\u4e0b\u304c\u3063\u305f\u56de\u6570\uff1a",
      katexEx3Drops: "\\frac{10}{2} = 5",
      ex3TotalLabel: "\u6c17\u6e29\u306e\u5408\u8a08\u4e0b\u964d\u91cf\uff1a",
      katexEx3Total: "5 \\times (-4) = -20\\,\\mathrm{^\\circ C}",
      ex3FinalLabel: "\u6700\u7d42\u6c17\u6e29\uff1a",
      katexEx3Final: "18 + (-20) = 18 - 20 = -2\\,\\mathrm{^\\circ C}",
      step3: "\u624b\u9806 3\uff1a",
      ex3Answer: "\u3057\u305f\u304c\u3063\u3066\u300110 \u6642\u9593\u5f8c\u306e\u5c71\u9802\u306e\u6c17\u6e29\u306f",
      ex4QLabel: "\u8a08\u7b97\u305b\u3088\uff1a",
      ex4QAnd: "\u3068",
      prop1Title: "1. \u4ea4\u63db\u6cd5\u5247",
      prop1Desc: "\u4e57\u6cd5\u306e\u56e0\u6570\u306e\u9806\u5e8f\u306f\u7d50\u679c\u306b\u5f71\u97ff\u3057\u307e\u305b\u3093\u30022 \u3064\u306e\u6570\u306e\u4f4d\u7f6e\u3092\u5165\u308c\u66ff\u3048\u3066\u3082\u7a4d\u306f\u5909\u308f\u308a\u307e\u305b\u3093\u3002",
      prop2Title: "2. \u4e57\u6cd5\u306e\u5358\u4f4d\u5143",
      prop2DescA: "\u6570",
      prop2DescB: "\u306f\u4e57\u6cd5\u306e\u5358\u4f4d\u5143\u3067\u3059\u3002\u3069\u3093\u306a\u6570\u306b 1 \u3092\u639b\u3051\u3066\u3082\u305d\u306e\u6570\u81ea\u8eab\u306b\u306a\u308a\u307e\u3059\u3002",
      prop3Title: "3. \u7d50\u5408\u6cd5\u5247",
      prop3Desc: "3 \u3064\u306e\u6570\u306e\u639b\u3051\u65b9\u306e\u30b0\u30eb\u30fc\u30d7\u5316\u306e\u4ed5\u65b9\u306f\u6700\u7d42\u7d50\u679c\u306b\u5f71\u97ff\u3057\u307e\u305b\u3093\u3002",
      exampleLabel: "\u4f8b\uff1a",
      prop4Title: "4. \u9589\u5305\u6027",
      prop4Desc: "2 \u3064\u306e\u6574\u6570\u306e\u7a4d\u306f\u5e38\u306b\u6574\u6570\u3067\u3059\u3002\u4e57\u6cd5\u306b\u3088\u3063\u3066\u6574\u6570\u306e\u96c6\u5408\u306e\u5916\u306e\u6570\u304c\u751f\u3058\u308b\u3053\u3068\u306f\u3042\u308a\u307e\u305b\u3093\u3002",
      katexClosure: "a, b \\in \\mathbb{Z} \\Longrightarrow a \\times b \\in \\mathbb{Z}",
      signRuleConcTitle: "\u7b26\u53f7\u898f\u5247\u307e\u3068\u3081\uff1a",
      memoBold: "\u899a\u3048\u65b9\uff1a",
      memoText: "\u7b26\u53f7\u304c\u540c\u3058 \u2192 \u6b63 \u00a0|\u00a0 \u7b26\u53f7\u304c\u9055\u3046 \u2192 \u8ca0",
      propSummaryTitle: "\u6027\u8cea\u307e\u3068\u3081\uff1a",
      commLabel: "\u4ea4\u63db\u6cd5\u5247\uff1a",
      identLabel: "\u5358\u4f4d\u5143\uff1a",
      assocLabel: "\u7d50\u5408\u6cd5\u5247\uff1a",
      closureLabel: "\u9589\u5305\u6027\uff1a",
      closureDesc: "\u6574\u6570\u306e\u7a4d\u306f\u5e38\u306b\u6574\u6570",
      tipsSectionTitle: "\u554f\u984c\u89e3\u6cd5\u306e\u30af\u30a4\u30c3\u30af\u30d2\u30f3\u30c8\uff1a",
      tip1Bold: "\u307e\u305a\u7d76\u5bfe\u5024\u3092\u8a08\u7b97\u3059\u308b",
      tip1Body: "\u3001\u305d\u308c\u304b\u3089\u7b26\u53f7\u3092\u6c7a\u3081\u308b\u3002\u4f8b\uff1a(\u22126) \u00d7 (\u22127)\uff1a\u7d76\u5bfe\u5024 = 42\u3001\u7b26\u53f7\uff1a(\u2212)\u00d7(\u2212) = (+)\u3001\u3088\u3063\u3066 42\u3002",
      tip2Bold: "\u6700\u3082\u5185\u5074\u306e\u62ec\u5f27\u304b\u3089\u8a08\u7b97\u3059\u308b",
      tip2Body: "\u9023\u9396\u4e57\u6cd5\u3067\u306f\u3001\u5916\u5074\u306b\u5411\u304b\u3063\u3066\u8a08\u7b97\u3092\u7d9a\u3051\u308b\u3002",
      tip3Bold: "\u8ca0\u306e\u7b26\u53f7\u306e\u6570\u3092\u6570\u3048\u308b",
      tip3Body: "\uff1a\u5076\u6570 \u2192 \u6b63\u3001\u5947\u6570 \u2192 \u8ca0\u3002\u4f8b\uff1a(\u22121)\u00d7(\u22122)\u00d7(\u22123) = \u22126\uff083\u500b\u306e\u8ca0 = \u5947\u6570 \u2192 \u8ca0\uff09\u3002",
      tip4Bold: "\u4ea4\u63db\u6cd5\u5247\u3092\u5229\u7528\u3059\u308b",
      tip4Body: "\u8a08\u7b97\u3092\u7c21\u7d75\u5316\u3059\u308b\u305f\u3081\u306b\u3002\u56e0\u6570\u306e\u9806\u5e8f\u3092\u4e26\u3073\u66ff\u3048\u3066\u639b\u3051\u3084\u3059\u304f\u3059\u308b\u3002",
      summaryTitle: "\u00d7\ufe0f \u5b8c\u5168\u307e\u3068\u3081",
      summarySubtitle: "\u6574\u6570\u306e\u4e57\u6cd5 \u2014 \u4e2d\u5b661\u5e74",
      sum1Title: "\u4e57\u6cd5\u306e\u7b26\u53f7\u898f\u5247 \u2014 \u899a\u3048\u3088\u3046\uff01",
      quickFormulaLabel: "\ud83d\udd11 \u65e9\u898b\uff1a",
      qfSameWord: "\u7b26\u53f7\u304c",
      qfSame: "\u540c\u3058",
      qfPosResult: "\u2192 \u7d50\u679c\u306f",
      qfPos: "\u6b63",
      qfDiffSep: "\u00a0|\u00a0 \u7b26\u53f7\u304c",
      qfDiff: "\u9055\u3046",
      qfNegResult: "\u2192 \u7d50\u679c\u306f",
      qfNeg: "\u8ca0",
      sum2Title: "\u6574\u6570\u306e\u4e57\u6cd5\u306e\u6027\u8cea",
      sum3Title: "\u4e57\u6cd5\u306e\u30b9\u30de\u30fc\u30c8\u306a\u30d2\u30f3\u30c8\u3068\u30b3\u30c4",
      trickSameSign: "\u7b26\u53f7\u304c\u540c\u3058 = \u6b63\u3001\u7b26\u53f7\u304c\u9055\u3046 = \u8ca0",
      trickSameSignDetail: "\u899a\u3048\u308b\u5fc5\u8981\u304c\u3042\u308b\u7b26\u53f7\u306e\u898f\u5247\u306f\u3053\u306e 1 \u3064\u3060\u3051\u3067\u3059\u3002\u3059\u3079\u3066\u306e\u30b1\u30fc\u30b9\u304c\u3053\u306e\u7c21\u5358\u306a\u898f\u5247\u3067\u30ab\u30d0\u30fc\u3055\u308c\u307e\u3059\uff01",
      trickCountNeg: "\u9023\u9396\u4e57\u6cd5\u3067\u8ca0\u306e\u7b26\u53f7\u3092\u6570\u3048\u308b",
      trickCountNegDetail: "\u8ca0\u306e\u7b26\u53f7\u304c\u5076\u6570 \u2192 \u6b63\u3002\u5947\u6570 \u2192 \u8ca0\u3002\u4f8b\uff1a(\u22122)\u00d7(\u22123)\u00d7(\u22124) = 3 \u500b\u306e\u8ca0\uff08\u5947\u6570\uff09\u2192 \u8ca0\u3002",
      trickDistrib: "\u5206\u914d\u6cd5\u5247\u3067\u5927\u304d\u306a\u7a4d\u3092\u5206\u89e3\u3059\u308b",
      trickDistribDetail: "7 \u00d7 (\u221218) \u3092 7 \u00d7 (\u221220 + 2) = 7\u00d7(\u221220) + 7\u00d72 = \u2212140 + 14 = \u2212126 \u3068\u8a08\u7b97\u3002\u3082\u3063\u3068\u7c21\u5358\uff01",
      trickVerify: "\u9006\u7b97\u3067\u691c\u8a3c\u3059\u308b",
      trickVerifyDetail: "a \u00d7 b = c \u306a\u3089\u3070\u3001c \u00f7 b = a \u306e\u306f\u305a\u3002\u8a08\u7b97\u7d50\u679c\u306e\u691c\u8a3c\u306b\u4f7f\u3044\u307e\u3057\u3087\u3046\u3002",
      conclusionFinal: "\u7d50\u8ad6",
      conclusionBody: "\u6574\u6570\u306e\u4e57\u6cd5\u306f",
      conclusionBodyB: "\u300c\u7b26\u53f7\u304c\u540c\u3058\u306a\u3089\u6b63\u3001\u9055\u3046\u306a\u3089\u8ca0\u300d\u3068\u3044\u3046",
      conclusionBodyC: "\u305f\u3063\u305f 1 \u3064\u306e\u9ec4\u91d1\u5247\u3057\u304b\u3042\u308a\u307e\u305b\u3093\u3002",
      conclusionBodyD: "\u4ea4\u63db\u30fb\u7d50\u5408\u30fb\u5206\u914d\u6cd5\u5247",
      conclusionBodyE: "\u3092\u4f7f\u3048\u3070\u3001\u3069\u3093\u306a\u5927\u304d\u306a\u6574\u6570\u306e\u4e57\u6cd5\u3082\u7d20\u65e9\u304f\u7cfb\u7d71\u7684\u306b\u89e3\u3051\u307e\u3059\uff01",
      tags: ["\u7b26\u53f7\u540c\u3058 = +", "\u7b26\u53f7\u9055\u3046 = \u2212", "\u8ca0\u5076\u6570\u500b = +", "\u4ea4\u63db\u6cd5\u5247", "\u5206\u914d\u6cd5\u5247"],
      nextLabel: "\ud83d\ude80 \u6b21\u3078\uff1a\u6574\u6570\u306e\u9664\u6cd5\uff01",
      prevBtn: "\u2190 \u6e1b\u6cd5",
      backBtn: "\u30e1\u30cb\u30e5\u30fc\u306b\u623b\u308b",
      propKomutatif: "\u4ea4\u63db\u6cd5\u5247",
      propAsosiatif: "\u7d50\u5408\u6cd5\u5247",
      propDistributif: "\u5206\u914d\u6cd5\u5247",
      propIdentitas: "\u5358\u4f4d\u5143",
      propNol: "\u96f6",
    },
  };

  const localizedContent = {
    id: {},
    en: {},
    "ms-MY": {
      title: "PENDARABAN NOMBOR BULAT",
      subtitle: "Tingkatan 1 - Integer - Matematik",
      svgPosPos: "Setiap faktor +1 \u2192 hasil bertambah +3  \u2234 (+) \u00d7 (+) = (+) \u2713",
      svgPosNeg: "Setiap faktor +1 \u2192 hasil berkurang \u22123  \u2234 (+) \u00d7 (\u2212) = (\u2212) \u2713",
      svgNegPos: "Setiap faktor \u22121 \u2192 hasil berkurang \u22122  \u2234 (\u2212) \u00d7 (+) = (\u2212) \u2713",
      svgNegNeg1: "Hasil meningkat +1 setiap langkah \u2192 apabila faktor pengganda menjadi negatif,",
      svgNegNeg2: "hasilnya menjadi positif! \u2234 (\u2212) \u00d7 (\u2212) = (+) \u2713",
      secIntroTitle: "Memahami Maksud Pendaraban",
      secPosPosTitle: "Positif \u00d7 Positif = Positif",
      secPosNegTitle: "Positif \u00d7 Negatif = Negatif",
      secNegPosTitle: "Negatif \u00d7 Positif = Negatif",
      secNolSatuTitle: "Pendaraban dengan 0 dan 1",
      secContohTitle: "Contoh dan Penyelesaian",
      secSifatTitle: "Sifat Pendaraban Integer",
      secKesimpulanTitle: "Kesimpulan dan Petua Pendaraban Integer",
      introP: "Sebelum belajar pendaraban integer, mari kita ingat semula maksud pendaraban yang telah dipelajari.",
      introBold: "Pendaraban ialah penambahan berulang!",
      basicConceptTitle: "Konsep Asas Pendaraban:",
      desc2x3: "bermaksud terdapat",
      desc2x3Bold: "dua kumpulan tiga",
      desc4x5Bold: "empat kumpulan lima",
      rememberTitle: "Ingat!",
      rememberBody: "bermaksud",
      rememberBody2: "ditambah sebanyak",
      rememberBody3: "kali, BUKAN sebaliknya! Jadi",
      rememberBody4: "bukan",
      posPosIntro: "Ini kes paling mudah dan telah dipelajari sejak sekolah rendah. Oleh sebab pendaraban ialah",
      posPosIntroBold: "penambahan berulang",
      posPosIntroC: ", hasil darab dua nombor positif sentiasa positif.",
      posPosPatternTitle: "Perhatikan corak (darab dengan 3):",
      posPosG1: "(satu kumpulan 3)",
      posPosG2: "(dua kumpulan 3)",
      posPosG3: "(tiga kumpulan 3)",
      posPosG4: "(empat kumpulan 3)",
      conclusionLabel: "Kesimpulan:",
      logicTitle: "Logik Mudah:",
      posPosLogic: "Jika kamu mempunyai",
      posPosLogic2: "kumpulan yang setiap satunya mengandungi",
      posPosLogic3: "objek, jumlahnya sentiasa",
      posPosLogic4: "objek \u2014 tidak pernah negatif!",
      posNegIntro: "Dengan konsep penambahan berulang, kita boleh mengira hasil darab nombor positif dengan nombor negatif:",
      posNegPatternTitle: "Perhatikan corak:",
      posNegG1: "(satu kumpulan -3)",
      posNegG2: "(dua kumpulan -3)",
      posNegG3: "(tiga kumpulan -3)",
      posNegG4: "(empat kumpulan -3)",
      negPosIntro: "Apakah yang berlaku apabila nombor",
      negPosIntroB: "negatif",
      negPosIntroC: "didarab dengan nombor",
      negPosIntroD: "positif",
      negPosIntroE: "? Perhatikan corak ini \u2014 setiap kali faktor pertama berkurang 1 dan menjadi negatif, hasilnya turut menurun!",
      negPosPatternLabel: "(\u2212) \u00d7 (+) \u2014 corak menurun:",
      negNegTitle: "Negatif \u00d7 Negatif = Positif",
      negNegDesc: "Ikuti lengkung",
      negNegDescB: "ke bawah \u2014 setiap kali faktor pertama berkurang 1 dan menjadi negatif, hasil darabnya pula",
      negNegDescC: "meningkat menjadi positif",
      negNegDescD: "! Lengkung malap menunjukkan corak awal, lengkung terang menunjukkan kawasan negatif \u00d7 negatif.",
      easyMemoBold: "Cara Mudah Mengingat:",
      easyMemoText: "Bayangkan tanda negatif sebagai arah yang diterbalikkan. Satu tanda negatif membalikkan arah kepada negatif, tetapi dua tanda negatif membalikkan arah dua kali lalu kembali kepada positif!",
      mulBy0Title: "Pendaraban dengan 0:",
      mulBy0Desc: "Apa-apa nombor yang didarab dengan 0 sentiasa menghasilkan 0. Jika terdapat 0 kumpulan sesuatu objek, memang tiada objek langsung!",
      mulBy1Title: "Pendaraban dengan 1 (Unsur Identiti):",
      mulBy1DescA: "Apa-apa nombor yang didarab dengan 1 menghasilkan nombor itu sendiri. Nombor 1 disebut",
      identityTerm: "unsur identiti",
      mulBy1DescB: "pendaraban.",
      signRuleSummaryTitle: "Ringkasan Peraturan Tanda Pendaraban:",
      thNum1: "Nombor 1",
      thNum2: "Nombor 2",
      thResult: "Hasil",
      tdPositive: "Positif (+)",
      tdNegative: "Negatif (-)",
      badgeEasy: "MUDAH",
      badgeMedium: "SEDERHANA",
      badgeHard: "SUKAR",
      badgeBonus: "BONUS",
      ex1: "Contoh 1",
      ex2: "Contoh 2",
      ex3: "Contoh 3: Soalan Berayat",
      ex4: "Contoh 4: Operasi Gabungan",
      exQLabel: "Hitung hasil darab berikut:",
      solutionLabel: "PENYELESAIAN:",
      ruleLabel: "Peraturan:",
      rulePosNeg: "Positif \u00d7 Negatif = Negatif",
      ruleNegPos: "Negatif \u00d7 Positif = Negatif",
      ruleNegNeg: "Negatif \u00d7 Negatif = Positif",
      answerLabel: "Jawapan:",
      step1: "Langkah 1:",
      step2: "Langkah 2:",
      step3: "Langkah 3:",
      ex2aS1: "Kira ungkapan dalam kurungan dahulu.",
      ex2aS2: "Darabkan hasilnya dengan 9.",
      ex2bS1: "Kira penambahan dalam kurungan.",
      ex2bS2: "Darabkan hasilnya dengan 12.",
      ex2cS1: "Kira pendaraban dalam kurungan.",
      ex2cS2: "Darabkan hasilnya dengan -8. (Negatif \u00d7 Negatif = Positif)",
      ex3Q: "Suhu di puncak sebuah gunung pada waktu petang ialah 18\u00b0C. Setiap 2 jam, suhu turun 4\u00b0C. Tentukan suhu di puncak gunung itu selepas 10 jam!",
      ex3S1: "Tentukan berapa kali suhu turun dalam tempoh 10 jam.",
      ex3S2: "Hitung jumlah penurunan suhu. Penurunan suhu ialah perubahan negatif!",
      ex3S3: "Hitung suhu akhir dengan menambahkan perubahan suhu kepada suhu awal.",
      ex3DropsLabel: "Bilangan penurunan suhu:",
      ex3TotalLabel: "Jumlah penurunan suhu:",
      ex3FinalLabel: "Suhu akhir:",
      ex3Answer: "Jadi, suhu di puncak gunung selepas 10 jam ialah",
      ex4QLabel: "Hitung:",
      ex4QAnd: "dan",
      prop1Title: "1. Sifat Komutatif (Pertukaran)",
      prop1Desc: "Susunan faktor dalam pendaraban tidak mempengaruhi hasil. Menukar kedudukan dua nombor tidak mengubah hasil darab.",
      prop2Title: "2. Unsur Identiti Pendaraban",
      prop2DescA: "Nombor",
      prop2DescB: "ialah unsur identiti pendaraban. Apa-apa nombor yang didarab dengan 1 menghasilkan nombor itu sendiri.",
      prop3Title: "3. Sifat Asosiatif (Pengelompokan)",
      prop3Desc: "Cara mengelompokkan tiga nombor yang didarab tidak mempengaruhi hasil akhirnya.",
      exampleLabel: "Contoh:",
      prop4Title: "4. Sifat Tertutup",
      prop4Desc: "Hasil darab dua integer sentiasa integer. Pendaraban tidak menghasilkan nombor di luar set integer.",
      signRuleConcTitle: "Kesimpulan Peraturan Tanda:",
      memoBold: "Cara mudah mengingat:",
      memoText: "Tanda sama \u2192 positif \u00a0|\u00a0 Tanda berbeza \u2192 negatif",
      propSummaryTitle: "Ringkasan Sifat:",
      commLabel: "Komutatif:",
      identLabel: "Identiti:",
      assocLabel: "Asosiatif:",
      closureLabel: "Tertutup:",
      closureDesc: "Hasil darab integer sentiasa integer",
      tipsSectionTitle: "Petua Pantas Menyelesaikan Soalan:",
      tip1Bold: "Hitung nilai mutlak dahulu",
      tip1Body: ", kemudian tentukan tandanya. Contoh: -6 \u00d7 -7: nilai mutlak = 42, tanda (\u2212)\u00d7(\u2212) = (+), jadi hasilnya 42.",
      tip2Bold: "Selesaikan kurungan paling dalam dahulu",
      tip2Body: "untuk pendaraban berantai, kemudian teruskan ke bahagian luar.",
      tip3Bold: "Kira bilangan tanda negatif",
      tip3Body: ": genap \u2192 hasil positif, ganjil \u2192 hasil negatif. Contoh: (-1)\u00d7(-2)\u00d7(-3) = -6 (3 tanda negatif = ganjil \u2192 negatif).",
      tip4Bold: "Gunakan sifat komutatif",
      tip4Body: "untuk memudahkan pengiraan. Susun semula faktor supaya lebih mudah didarab.",
      summaryTitle: "\u00d7\ufe0f RINGKASAN LENGKAP",
      summarySubtitle: "Pendaraban Integer \u2014 Tingkatan 1",
      sum1Title: "Peraturan Tanda Pendaraban \u2014 Ingat Ini!",
      quickFormulaLabel: "\ud83d\udd11 Rumus Pantas:",
      qfSameWord: "Tanda",
      qfSame: "SAMA",
      qfPosResult: "\u2192 hasil",
      qfPos: "POSITIF",
      qfDiffSep: "\u00a0|\u00a0 Tanda",
      qfDiff: "BERBEZA",
      qfNegResult: "\u2192 hasil",
      qfNeg: "NEGATIF",
      sum2Title: "Sifat Pendaraban Integer",
      sum3Title: "Petua dan Trik Pendaraban",
      trickSameSign: "Tanda sama = positif, tanda berbeza = negatif",
      trickSameSignDetail: "Inilah satu-satunya peraturan tanda yang perlu diingat. Semua kes terangkum dalam peraturan mudah ini!",
      trickCountNeg: "Kira tanda negatif dalam pendaraban berantai",
      trickCountNegDetail: "Bilangan tanda negatif genap \u2192 hasil positif; bilangan ganjil \u2192 hasil negatif. Contoh: (-2)\u00d7(-3)\u00d7(-4) mempunyai 3 tanda negatif (ganjil) \u2192 hasil negatif.",
      trickDistrib: "Pecahkan hasil darab besar menggunakan sifat distributif",
      trickDistribDetail: "Kira 7 \u00d7 (-18) sebagai 7 \u00d7 (-20 + 2) = 7\u00d7(-20) + 7\u00d72 = -140 + 14 = -126. Lebih mudah!",
      trickVerify: "Semak dengan operasi songsang",
      trickVerifyDetail: "Jika a \u00d7 b = c, maka c \u00f7 b mestilah a. Gunakan cara ini untuk menyemak jawapan.",
      conclusionFinal: "KESIMPULAN",
      conclusionBody: "Pendaraban integer hanya mempunyai",
      conclusionBodyB: "satu peraturan utama",
      conclusionBodyC: ": tanda sama menghasilkan positif, tanda berbeza menghasilkan negatif. Dengan sifat",
      conclusionBodyD: "komutatif, asosiatif dan distributif",
      conclusionBodyE: ", pendaraban integer boleh diselesaikan dengan cepat dan teratur!",
      tags: ["Tanda Sama = +", "Tanda Berbeza = \u2212", "Negatif Genap = +", "Komutatif", "Distributif"],
      nextLabel: "\ud83d\ude80 Seterusnya: Pembahagian Integer!",
      prevBtn: "\u2190 Penolakan",
      backBtn: "Kembali ke Menu",
      propKomutatif: "Komutatif",
      propAsosiatif: "Asosiatif",
      propDistributif: "Distributif",
      propIdentitas: "Identiti",
      propNol: "Sifar",
    },
    ja: {},
    "zh-CN": {
      title: "整数乘法",
      subtitle: "七年级 - 整数 - 数学",
      svgPosPos: "每个因数增加 +1 \u2192 结果增加 +3  \u2234 (+) \u00d7 (+) = (+) \u2713",
      svgPosNeg: "每个因数增加 +1 \u2192 结果减少 \u22123  \u2234 (+) \u00d7 (\u2212) = (\u2212) \u2713",
      svgNegPos: "每个因数减少 \u22121 \u2192 结果减少 \u22122  \u2234 (\u2212) \u00d7 (+) = (\u2212) \u2713",
      svgNegNeg1: "结果每次增加 +1 \u2192 当乘数变为负数时，",
      svgNegNeg2: "结果变为正数！ \u2234 (\u2212) \u00d7 (\u2212) = (+) \u2713",
      secIntroTitle: "理解乘法的含义",
      secPosPosTitle: "正数 \u00d7 正数 = 正数",
      secPosNegTitle: "正数 \u00d7 负数 = 负数",
      secNegPosTitle: "负数 \u00d7 正数 = 负数",
      secNolSatuTitle: "乘以 0 和 1",
      secContohTitle: "例题与解析",
      secSifatTitle: "整数乘法的性质",
      secKesimpulanTitle: "整数乘法总结与技巧",
      introP: "学习整数乘法前，先回顾一下我们学过的乘法含义。",
      introBold: "乘法就是重复相加！",
      basicConceptTitle: "乘法的基本概念：",
      desc2x3: "表示有",
      desc2x3Bold: "两组三",
      desc4x5Bold: "四组五",
      rememberTitle: "记住！",
      rememberBody: "表示",
      rememberBody2: "相加",
      rememberBody3: "次，而不是反过来！所以",
      rememberBody4: "不是",
      posPosIntro: "这是最简单的情况，也是小学阶段学过的内容。因为乘法是",
      posPosIntroBold: "重复相加",
      posPosIntroC: "，所以两个正数相乘的结果一定是正数。",
      posPosPatternTitle: "观察规律（乘以 3）：",
      posPosG1: "（一个 3）",
      posPosG2: "（两个 3）",
      posPosG3: "（三个 3）",
      posPosG4: "（四个 3）",
      conclusionLabel: "结论：",
      logicTitle: "简单理解：",
      posPosLogic: "如果有",
      posPosLogic2: "组，每组包含",
      posPosLogic3: "个物体，那么总数始终是",
      posPosLogic4: "个物体——不会是负数！",
      posNegIntro: "利用重复相加的概念，可以计算正数与负数的乘积：",
      posNegPatternTitle: "观察规律：",
      posNegG1: "（一个 -3）",
      posNegG2: "（两个 -3）",
      posNegG3: "（三个 -3）",
      posNegG4: "（四个 -3）",
      negPosIntro: "如果",
      negPosIntroB: "负数",
      negPosIntroC: "乘以",
      negPosIntroD: "正数",
      negPosIntroE: "会怎样？请观察下面的规律：第一个因数每减少 1，结果也会继续减少！",
      negPosPatternLabel: "(\u2212) \u00d7 (+) \u2014 递减规律：",
      negNegTitle: "负数 \u00d7 负数 = 正数",
      negNegDesc: "沿着弧线",
      negNegDescB: "向下观察——第一个因数每减少 1，乘积反而",
      negNegDescC: "上升并变成正数",
      negNegDescD: "！较暗的弧线表示初始规律，较亮的弧线表示负数乘负数的区域。",
      easyMemoBold: "记忆小窍门：",
      easyMemoText: "把负号想成“反向”。一个负号让方向转为负向，两个负号反转两次，方向就回到正向！",
      mulBy0Title: "乘以 0：",
      mulBy0Desc: "任何数乘以 0 都等于 0。可以这样理解：如果有 0 组物品，就什么也没有！",
      mulBy1Title: "乘以 1（乘法单位元）：",
      mulBy1DescA: "任何数乘以 1 都等于它本身。数字 1 称为乘法的",
      identityTerm: "单位元",
      mulBy1DescB: "。",
      signRuleSummaryTitle: "乘法符号规则总结：",
      thNum1: "数 1",
      thNum2: "数 2",
      thResult: "结果",
      tdPositive: "正数 (+)",
      tdNegative: "负数 (-)",
      badgeEasy: "简单",
      badgeMedium: "中等",
      badgeHard: "困难",
      badgeBonus: "加分题",
      ex1: "例题 1",
      ex2: "例题 2",
      ex3: "例题 3：应用题",
      ex4: "例题 4：混合运算",
      exQLabel: "计算下列乘积：",
      solutionLabel: "解答：",
      ruleLabel: "规则：",
      rulePosNeg: "正数 \u00d7 负数 = 负数",
      ruleNegPos: "负数 \u00d7 正数 = 负数",
      ruleNegNeg: "负数 \u00d7 负数 = 正数",
      answerLabel: "答案：",
      step1: "步骤 1：",
      step2: "步骤 2：",
      step3: "步骤 3：",
      ex2aS1: "先计算括号内的表达式。",
      ex2aS2: "将结果乘以 9。",
      ex2bS1: "先计算括号内的加法。",
      ex2bS2: "将结果乘以 12。",
      ex2cS1: "先计算括号内的乘法。",
      ex2cS2: "将结果乘以 -8。（负数 \u00d7 负数 = 正数）",
      ex3Q: "某山顶傍晚的气温为 18\u00b0C，每 2 小时下降 4\u00b0C。求 10 小时后山顶的气温！",
      ex3S1: "计算 10 小时内气温下降了几次。",
      ex3S2: "计算气温总共下降的幅度。下降表示负变化！",
      ex3S3: "将温度变化加到初始气温上，求出最终气温。",
      ex3DropsLabel: "下降次数：",
      ex3TotalLabel: "总降温：",
      ex3FinalLabel: "最终气温：",
      ex3Answer: "因此，10 小时后山顶的气温是",
      ex4QLabel: "计算：",
      ex4QAnd: "和",
      prop1Title: "1. 交换律",
      prop1Desc: "乘法中因数的顺序不影响结果。交换两个数的位置，乘积不变。",
      prop2Title: "2. 乘法单位元",
      prop2DescA: "数字",
      prop2DescB: "是乘法单位元。任何数乘以 1 都等于它本身。",
      prop3Title: "3. 结合律",
      prop3Desc: "三个数相乘时，分组方式不会改变最终结果。",
      exampleLabel: "例：",
      prop4Title: "4. 封闭性",
      prop4Desc: "两个整数的乘积仍是整数。乘法不会得到整数集合以外的数。",
      signRuleConcTitle: "符号规则总结：",
      memoBold: "记忆方法：",
      memoText: "同号 \u2192 正数 \u00a0|\u00a0 异号 \u2192 负数",
      propSummaryTitle: "性质总结：",
      commLabel: "交换律：",
      identLabel: "单位元：",
      assocLabel: "结合律：",
      closureLabel: "封闭性：",
      closureDesc: "整数的乘积始终是整数",
      tipsSectionTitle: "快速解题技巧：",
      tip1Bold: "先计算绝对值",
      tip1Body: "，再判断符号。例如：-6 \u00d7 -7，绝对值为 42，符号为 (\u2212)\u00d7(\u2212)=(+)，所以结果是 42。",
      tip2Bold: "先计算最里面的括号",
      tip2Body: "，再由内向外进行连乘。",
      tip3Bold: "统计负号的数量",
      tip3Body: "：偶数个 \u2192 结果为正，奇数个 \u2192 结果为负。例如：(-1)\u00d7(-2)\u00d7(-3)=-6（3 个负号，奇数 \u2192 负数）。",
      tip4Bold: "利用交换律",
      tip4Body: "简化计算。调整因数顺序，让乘法更容易。",
      summaryTitle: "\u00d7\ufe0f 完整总结",
      summarySubtitle: "整数乘法 \u2014 七年级",
      sum1Title: "乘法符号规则 \u2014 请记住！",
      quickFormulaLabel: "\ud83d\udd11 快速公式：",
      qfSameWord: "符号",
      qfSame: "相同",
      qfPosResult: "\u2192 结果为",
      qfPos: "正数",
      qfDiffSep: "\u00a0|\u00a0 符号",
      qfDiff: "不同",
      qfNegResult: "\u2192 结果为",
      qfNeg: "负数",
      sum2Title: "整数乘法的性质",
      sum3Title: "乘法技巧",
      trickSameSign: "同号得正，异号得负",
      trickSameSignDetail: "只需记住这一条符号规则，就能涵盖所有情况！",
      trickCountNeg: "统计连乘中的负号",
      trickCountNegDetail: "负号个数为偶数 \u2192 结果为正；为奇数 \u2192 结果为负。例如：(-2)\u00d7(-3)\u00d7(-4) 有 3 个负号（奇数）\u2192 结果为负。",
      trickDistrib: "用分配律拆解较大的乘积",
      trickDistribDetail: "将 7 \u00d7 (-18) 写成 7 \u00d7 (-20 + 2) = 7\u00d7(-20) + 7\u00d72 = -140 + 14 = -126。更简单！",
      trickVerify: "用逆运算检查",
      trickVerifyDetail: "若 a \u00d7 b = c，则 c \u00f7 b 应等于 a。用它检查乘法答案。",
      conclusionFinal: "结论",
      conclusionBody: "整数乘法只有",
      conclusionBodyB: "整数乘法只有一条重要规则",
      conclusionBodyC: "：同号得正，异号得负。运用",
      conclusionBodyD: "交换律、结合律和分配律",
      conclusionBodyE: "，就能快速、有条理地完成整数乘法！",
      tags: ["同号 = +", "异号 = \u2212", "偶数个负号 = +", "交换律", "分配律"],
      nextLabel: "\ud83d\ude80 下一步：整数除法！",
      prevBtn: "\u2190 减法",
      backBtn: "返回菜单",
      propKomutatif: "交换律",
      propAsosiatif: "结合律",
      propDistributif: "分配律",
      propIdentitas: "单位元",
      propNol: "零",
    },
    ru: {
      title: "УМНОЖЕНИЕ ЦЕЛЫХ ЧИСЕЛ",
      subtitle: "7 класс — Целые числа — Математика",
      svgPosPos: "Каждый множитель +1 \u2192 результат растёт на +3  \u2234 (+) \u00d7 (+) = (+) \u2713",
      svgPosNeg: "Каждый множитель +1 \u2192 результат уменьшается на 3  \u2234 (+) \u00d7 (\u2212) = (\u2212) \u2713",
      svgNegPos: "Каждый множитель \u22121 \u2192 результат уменьшается на 2  \u2234 (\u2212) \u00d7 (+) = (\u2212) \u2713",
      svgNegNeg1: "Результат каждый раз увеличивается на 1 \u2192 когда множитель становится отрицательным,",
      svgNegNeg2: "результат становится положительным! \u2234 (\u2212) \u00d7 (\u2212) = (+) \u2713",
      secIntroTitle: "Смысл умножения",
      secPosPosTitle: "Положительное \u00d7 положительное = положительное",
      secPosNegTitle: "Положительное \u00d7 отрицательное = отрицательное",
      secNegPosTitle: "Отрицательное \u00d7 положительное = отрицательное",
      secNolSatuTitle: "Умножение на 0 и 1",
      secContohTitle: "Примеры с решениями",
      secSifatTitle: "Свойства умножения целых чисел",
      secKesimpulanTitle: "Выводы и советы по умножению целых чисел",
      introP: "Перед изучением умножения целых чисел вспомним, что означает умножение.",
      introBold: "Умножение — это повторное сложение!",
      basicConceptTitle: "Основное понятие умножения:",
      desc2x3: "означает",
      desc2x3Bold: "две группы по три",
      desc4x5Bold: "четыре группы по пять",
      rememberTitle: "Запомни!",
      rememberBody: "означает",
      rememberBody2: "складывается",
      rememberBody3: "раз, а не наоборот! Значит,",
      rememberBody4: "не",
      posPosIntro: "Это самый простой случай, знакомый ещё по начальной школе. Поскольку умножение — это",
      posPosIntroBold: "повторное сложение",
      posPosIntroC: ", произведение двух положительных чисел всегда положительно.",
      posPosPatternTitle: "Посмотри на закономерность (умножение на 3):",
      posPosG1: "(одна тройка)",
      posPosG2: "(две тройки)",
      posPosG3: "(три тройки)",
      posPosG4: "(четыре тройки)",
      conclusionLabel: "Вывод:",
      logicTitle: "Простое объяснение:",
      posPosLogic: "Если взять",
      posPosLogic2: "групп, в каждой по",
      posPosLogic3: "предметов, всего будет",
      posPosLogic4: "предметов — отрицательного числа не получится!",
      posNegIntro: "Используя повторное сложение, можно найти произведение положительного и отрицательного чисел:",
      posNegPatternTitle: "Посмотри на закономерность:",
      posNegG1: "(одна группа по -3)",
      posNegG2: "(две группы по -3)",
      posNegG3: "(три группы по -3)",
      posNegG4: "(четыре группы по -3)",
      negPosIntro: "Что происходит, если",
      negPosIntroB: "отрицательное",
      negPosIntroC: "число умножить на",
      negPosIntroD: "положительное",
      negPosIntroE: "число? Посмотри на закономерность: при уменьшении первого множителя на 1 результат тоже уменьшается!",
      negPosPatternLabel: "(\u2212) \u00d7 (+) — закономерность убывания:",
      negNegTitle: "Отрицательное \u00d7 отрицательное = положительное",
      negNegDesc: "Следи за дугами",
      negNegDescB: "вниз: при уменьшении первого множителя на 1 произведение, наоборот,",
      negNegDescC: "увеличивается и становится положительным",
      negNegDescD: "! Тусклые дуги показывают начальную закономерность, яркие — область отрицательных множителей.",
      easyMemoBold: "Как легко запомнить:",
      easyMemoText: "Представь знак минус как смену направления. Один минус направляет в отрицательную сторону, а два минуса меняют направление дважды — снова в положительную!",
      mulBy0Title: "Умножение на 0:",
      mulBy0Desc: "Любое число при умножении на 0 даёт 0. Если имеется 0 групп предметов, значит, предметов нет!",
      mulBy1Title: "Умножение на 1 (единичный элемент):",
      mulBy1DescA: "При умножении любого числа на 1 получается само число. Число 1 называют",
      identityTerm: "единичным элементом",
      mulBy1DescB: "умножения.",
      signRuleSummaryTitle: "Правила знаков при умножении:",
      thNum1: "Число 1",
      thNum2: "Число 2",
      thResult: "Результат",
      tdPositive: "Положительное (+)",
      tdNegative: "Отрицательное (-)",
      badgeEasy: "ЛЁГКИЙ",
      badgeMedium: "СРЕДНИЙ",
      badgeHard: "СЛОЖНЫЙ",
      badgeBonus: "ДОПОЛНИТЕЛЬНО",
      ex1: "Пример 1",
      ex2: "Пример 2",
      ex3: "Пример 3: Текстовая задача",
      ex4: "Пример 4: Смешанные действия",
      exQLabel: "Вычисли произведение:",
      solutionLabel: "РЕШЕНИЕ:",
      ruleLabel: "Правило:",
      rulePosNeg: "Положительное \u00d7 отрицательное = отрицательное",
      ruleNegPos: "Отрицательное \u00d7 положительное = отрицательное",
      ruleNegNeg: "Отрицательное \u00d7 отрицательное = положительное",
      answerLabel: "Ответ:",
      step1: "Шаг 1:",
      step2: "Шаг 2:",
      step3: "Шаг 3:",
      ex2aS1: "Сначала вычисли выражение в скобках.",
      ex2aS2: "Умножь результат на 9.",
      ex2bS1: "Сначала выполни сложение в скобках.",
      ex2bS2: "Умножь результат на 12.",
      ex2cS1: "Сначала выполни умножение в скобках.",
      ex2cS2: "Умножь результат на -8. (Отрицательное \u00d7 отрицательное = положительное)",
      ex3Q: "Вечером температура на вершине горы равна 18\u00b0C. Каждые 2 часа она понижается на 4\u00b0C. Найди температуру через 10 часов!",
      ex3S1: "Определи, сколько раз температура понизится за 10 часов.",
      ex3S2: "Вычисли общее понижение температуры. Понижение — это отрицательное изменение!",
      ex3S3: "Прибавь изменение температуры к начальной температуре, чтобы найти конечную.",
      ex3DropsLabel: "Количество понижений:",
      ex3TotalLabel: "Общее понижение температуры:",
      ex3FinalLabel: "Конечная температура:",
      ex3Answer: "Итак, через 10 часов температура на вершине будет",
      ex4QLabel: "Вычисли:",
      ex4QAnd: "и",
      prop1Title: "1. Переместительное свойство",
      prop1Desc: "Порядок множителей не влияет на результат. При перестановке двух чисел произведение не меняется.",
      prop2Title: "2. Единичный элемент умножения",
      prop2DescA: "Число",
      prop2DescB: "является единичным элементом умножения. При умножении на 1 любое число не меняется.",
      prop3Title: "3. Сочетательное свойство",
      prop3Desc: "Способ группировки трёх множителей не влияет на результат.",
      exampleLabel: "Пример:",
      prop4Title: "4. Замкнутость",
      prop4Desc: "Произведение двух целых чисел всегда целое. При умножении не получаются числа вне множества целых чисел.",
      signRuleConcTitle: "Итоговое правило знаков:",
      memoBold: "Как запомнить:",
      memoText: "Одинаковые знаки \u2192 плюс \u00a0|\u00a0 Разные знаки \u2192 минус",
      propSummaryTitle: "Свойства кратко:",
      commLabel: "Переместительное:",
      identLabel: "Единичный элемент:",
      assocLabel: "Сочетательное:",
      closureLabel: "Замкнутость:",
      closureDesc: "Произведение целых чисел всегда целое",
      tipsSectionTitle: "Советы для быстрых вычислений:",
      tip1Bold: "Сначала вычисли модуль",
      tip1Body: ", затем определи знак. Например, -6 \u00d7 -7: модуль равен 42, знаки (\u2212)\u00d7(\u2212) дают (+), значит, ответ 42.",
      tip2Bold: "Сначала вычисляй самые внутренние скобки",
      tip2Body: "в цепочке умножений, затем переходи наружу.",
      tip3Bold: "Посчитай количество знаков минус",
      tip3Body: ": чётное количество \u2192 результат положительный, нечётное \u2192 отрицательный. Например, (-1)\u00d7(-2)\u00d7(-3)=-6 (3 минуса, нечётное число \u2192 минус).",
      tip4Bold: "Используй переместительное свойство",
      tip4Body: "для упрощения вычислений. Переставь множители так, чтобы их было удобнее перемножить.",
      summaryTitle: "\u00d7\ufe0f ПОЛНЫЙ КОНСПЕКТ",
      summarySubtitle: "Умножение целых чисел — 7 класс",
      sum1Title: "Знаки при умножении — запомни!",
      quickFormulaLabel: "\ud83d\udd11 Краткое правило:",
      qfSameWord: "Знаки",
      qfSame: "ОДИНАКОВЫЕ",
      qfPosResult: "\u2192 результат",
      qfPos: "ПОЛОЖИТЕЛЬНЫЙ",
      qfDiffSep: "\u00a0|\u00a0 Знаки",
      qfDiff: "РАЗНЫЕ",
      qfNegResult: "\u2192 результат",
      qfNeg: "ОТРИЦАТЕЛЬНЫЙ",
      sum2Title: "Свойства умножения целых чисел",
      sum3Title: "Полезные приёмы умножения",
      trickSameSign: "Одинаковые знаки дают плюс, разные — минус",
      trickSameSignDetail: "Это единственное правило знаков, которое нужно запомнить. Оно охватывает все случаи!",
      trickCountNeg: "Считай минусы в цепочке умножений",
      trickCountNegDetail: "Чётное количество минусов \u2192 плюс; нечётное \u2192 минус. Например, (-2)\u00d7(-3)\u00d7(-4): три минуса (нечётное число) \u2192 результат отрицательный.",
      trickDistrib: "Разбивай большие произведения с помощью распределительного свойства",
      trickDistribDetail: "Вычисли 7 \u00d7 (-18) так: 7 \u00d7 (-20 + 2) = 7\u00d7(-20) + 7\u00d72 = -140 + 14 = -126. Так проще!",
      trickVerify: "Проверь результат обратным действием",
      trickVerifyDetail: "Если a \u00d7 b = c, то c \u00f7 b должно равняться a. Так можно проверить умножение.",
      conclusionFinal: "ВЫВОД",
      conclusionBody: "Для умножения целых чисел есть",
      conclusionBodyB: "одно главное правило",
      conclusionBodyC: ": одинаковые знаки дают плюс, разные — минус. Используя",
      conclusionBodyD: "переместительное, сочетательное и распределительное свойства",
      conclusionBodyE: ", можно быстро и последовательно умножать любые целые числа!",
      tags: ["Одинаковые знаки = +", "Разные знаки = \u2212", "Чётное число минусов = +", "Переместительное", "Распределительное"],
      nextLabel: "\ud83d\ude80 Далее: деление целых чисел!",
      prevBtn: "\u2190 Вычитание",
      backBtn: "Вернуться в меню",
      propKomutatif: "Переместительное",
      propAsosiatif: "Сочетательное",
      propDistributif: "Распределительное",
      propIdentitas: "Единичный элемент",
      propNol: "Ноль",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const baseContent: typeof translations.id = pickLang(translations, language);
  const localeContent: Partial<typeof translations.id> = localizedContent[language];
  const c = { ...baseContent, ...localeContent };

  return (
    <div className="animation-submaterial-route integer-animation-book-route integer-multiplication-book-route relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {c.title}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {c.subtitle}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">
          {/* Section: Pengantar */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("intro")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <span className="font-body font-semibold text-white">{c.secIntroTitle}</span>
              </div>
              {expandedSections.includes("intro") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("intro") && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {c.introP} <strong className="text-primary">{c.introBold}</strong>
                </p>

                <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 rounded-lg p-4">
                  <p className="font-body text-sm font-bold text-cyan-300 mb-3">{c.basicConceptTitle}</p>
                  <div className="space-y-3">
                    <div className="bg-slate-900/50 rounded p-3">
                      <p className="text-white/70 text-xs mb-1">
                        <InlineMath math="2 \times 3" /> {c.desc2x3} <strong>{c.desc2x3Bold}</strong>:
                      </p>
                      <BlockMath math="2 \times 3 = 3 + 3 = 6" />
                    </div>
                    <div className="bg-slate-900/50 rounded p-3">
                      <p className="text-white/70 text-xs mb-1">
                        <InlineMath math="4 \times 5" /> {c.desc2x3} <strong>{c.desc4x5Bold}</strong>:
                      </p>
                      <BlockMath math="4 \times 5 = 5 + 5 + 5 + 5 = 20" />
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200 leading-relaxed">
                    <strong>{c.rememberTitle}</strong>{" "}
                    <InlineMath math="a \times b" /> {c.rememberBody}{" "}
                    <InlineMath math="b" /> {c.rememberBody2}{" "}
                    <InlineMath math="a" /> {c.rememberBody3}{" "}
                    <InlineMath math="2 \times 3 = 3 + 3" />, {c.rememberBody4}{" "}
                    <InlineMath math="2 + 2 + 2" />.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Section: Positif × Positif */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("positifPositif")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-green-400" />
                <span className="font-body font-semibold text-white">{c.secPosPosTitle}</span>
              </div>
              {expandedSections.includes("positifPositif") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("positifPositif") && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {c.posPosIntro} <strong className="text-primary">{c.posPosIntroBold}</strong>{c.posPosIntroC}
                </p>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-3">{c.posPosPatternTitle}</p>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="1 \times 3 = 3" /></span>
                      <span className="text-white/50 text-xs">{c.posPosG1}</span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="2 \times 3 = 3 + 3 = 6" /></span>
                      <span className="text-white/50 text-xs">{c.posPosG2}</span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="3 \times 3 = 3 + 3 + 3 = 9" /></span>
                      <span className="text-white/50 text-xs">{c.posPosG3}</span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="4 \times 3 = 3 + 3 + 3 + 3 = 12" /></span>
                      <span className="text-white/50 text-xs">{c.posPosG4}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                  <div className="bg-slate-900/60 rounded-xl p-2 border border-green-500/20">
                    <PosTimesPosPatternSVG conclusionText={c.svgPosPos} />
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2">{c.conclusionLabel}</p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math={c.katexPosPos} />
                    <BlockMath math="a \times b = ab \quad (a, b > 0)" />
                  </div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200 leading-relaxed">
                    <strong>{c.logicTitle}</strong>{" "}
                    {language === "ja"
                      ? <>{c.posPosLogic2.replace("個の", "")} <InlineMath math="a" /> {c.posPosLogic2} <InlineMath math="b" /> {c.posPosLogic3} <InlineMath math="a \times b" /> {c.posPosLogic4}</>
                      : <>{c.posPosLogic} <InlineMath math="a" /> {c.posPosLogic2} <InlineMath math="b" /> {c.posPosLogic3} <InlineMath math="a \times b" /> {c.posPosLogic4}</>
                    }
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Section: Positif × Negatif */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("positifNegatif")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-orange-400" />
                <span className="font-body font-semibold text-white">{c.secPosNegTitle}</span>
              </div>
              {expandedSections.includes("positifNegatif") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("positifNegatif") && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {c.posNegIntro}
                </p>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-blue-300 mb-3">{c.posNegPatternTitle}</p>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="1 \times (-3) = -3" /></span>
                      <span className="text-white/50 text-xs">{c.posNegG1}</span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="2 \times (-3) = (-3) + (-3) = -6" /></span>
                      <span className="text-white/50 text-xs">{c.posNegG2}</span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="3 \times (-3) = (-3) + (-3) + (-3) = -9" /></span>
                      <span className="text-white/50 text-xs">{c.posNegG3}</span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 flex items-center justify-between">
                      <span><InlineMath math="4 \times (-3) = (-3) + (-3) + (-3) + (-3) = -12" /></span>
                      <span className="text-white/50 text-xs">{c.posNegG4}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3">
                  <div className="bg-slate-900/60 rounded-xl p-2 border border-orange-500/20">
                    <PosTimesNegPatternSVG conclusionText={c.svgPosNeg} />
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2">{c.conclusionLabel}</p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math={c.katexPosNeg} />
                    <BlockMath math="a \times (-b) = -ab" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section: Negatif × Positif + Negatif × Negatif */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("negatifNegatif")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-red-400" />
                <span className="font-body font-semibold text-white">{c.secNegPosTitle}</span>
              </div>
              {expandedSections.includes("negatifNegatif") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("negatifNegatif") && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "ja" ? (
                    <><strong className="text-red-400">{c.negPosIntroB}</strong>{c.negPosIntroC}<strong className="text-white">{c.negPosIntroD}</strong>{c.negPosIntroE}</>
                  ) : (
                    <>{c.negPosIntro} <strong className="text-red-400">{c.negPosIntroB}</strong> {c.negPosIntroC} <strong className="text-white">{c.negPosIntroD}</strong>{c.negPosIntroE}</>
                  )}
                </p>

                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                  <p className="font-body text-xs font-semibold text-red-300 mb-2">
                    {c.negPosPatternLabel}
                  </p>
                  <div className="bg-slate-900/60 rounded-xl p-2 border border-red-500/20">
                    <NegTimesPosPatternSVG conclusionText={c.svgNegPos} />
                  </div>
                </div>

                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-red-300 mb-2">{c.conclusionLabel}</p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math={c.katexNegPos} />
                    <BlockMath math="-a \times b = -ab" />
                  </div>
                </div>

                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                    <p className="font-body font-semibold text-white">{c.negNegTitle}</p>
                  </div>
                  <p className="font-body text-sm text-white/80">
                    {language === "ja" ? (
                      <><InlineMath math="-1 \times \ldots" />{c.negNegDescB} <strong className="text-yellow-300">{c.negNegDescC}</strong>{c.negNegDescD}</>
                    ) : (
                      <>{c.negNegDesc} <InlineMath math="-1 \times \ldots" /> {c.negNegDescB} <strong className="text-yellow-300">{c.negNegDescC}</strong>{c.negNegDescD}</>
                    )}
                  </p>
                  <div className="bg-slate-900/60 rounded-xl p-3 border border-yellow-500/20">
                    <NegTimesNegPatternSVG line1={c.svgNegNeg1} line2={c.svgNegNeg2} />
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2">{c.conclusionLabel}</p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math={c.katexNegNeg} />
                    <BlockMath math="(-a) \times (-b) = ab" />
                  </div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200 leading-relaxed">
                    <strong>{c.easyMemoBold}</strong> {c.easyMemoText}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Section: Perkalian dengan 0 dan 1 */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("nolSatu")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400" />
                <span className="font-body font-semibold text-white">{c.secNolSatuTitle}</span>
              </div>
              {expandedSections.includes("nolSatu") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("nolSatu") && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-red-300 mb-3">{c.mulBy0Title}</p>
                  <p className="font-body text-sm text-white/80 mb-3">{c.mulBy0Desc}</p>
                  <div className="space-y-2">
                    <div className="bg-slate-900/50 rounded p-2"><InlineMath math="5 \times 0 = 0" /></div>
                    <div className="bg-slate-900/50 rounded p-2"><InlineMath math="0 \times (-7) = 0" /></div>
                    <div className="bg-slate-900/50 rounded p-2"><InlineMath math="(-100) \times 0 = 0" /></div>
                  </div>
                  <div className="bg-slate-800/50 rounded p-3 mt-3">
                    <BlockMath math="a \times 0 = 0 \times a = 0" />
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-blue-300 mb-3">{c.mulBy1Title}</p>
                  <p className="font-body text-sm text-white/80 mb-3">
                    {c.mulBy1DescA} <strong className="text-primary">{c.identityTerm}</strong> {c.mulBy1DescB}
                  </p>
                  <div className="space-y-2">
                    <div className="bg-slate-900/50 rounded p-2"><InlineMath math="8 \times 1 = 8" /></div>
                    <div className="bg-slate-900/50 rounded p-2"><InlineMath math="1 \times (-15) = -15" /></div>
                    <div className="bg-slate-900/50 rounded p-2"><InlineMath math="(-99) \times 1 = -99" /></div>
                  </div>
                  <div className="bg-slate-800/50 rounded p-3 mt-3">
                    <BlockMath math="a \times 1 = 1 \times a = a" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/40 rounded-lg p-4">
                  <p className="font-body text-sm font-bold text-green-300 mb-3">{c.signRuleSummaryTitle}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/20">
                          <th className="py-2 px-3 text-left text-white/70">{c.thNum1}</th>
                          <th className="py-2 px-3 text-center text-white/70">×</th>
                          <th className="py-2 px-3 text-left text-white/70">{c.thNum2}</th>
                          <th className="py-2 px-3 text-center text-white/70">=</th>
                          <th className="py-2 px-3 text-left text-white/70">{c.thResult}</th>
                        </tr>
                      </thead>
                      <tbody className="font-mono">
                        <tr className="border-b border-white/10">
                          <td className="py-2 px-3 text-green-400">{c.tdPositive}</td>
                          <td className="py-2 px-3 text-center text-white/50">×</td>
                          <td className="py-2 px-3 text-green-400">{c.tdPositive}</td>
                          <td className="py-2 px-3 text-center text-white/50">=</td>
                          <td className="py-2 px-3 text-green-400 font-bold">{c.tdPositive}</td>
                        </tr>
                        <tr className="border-b border-white/10">
                          <td className="py-2 px-3 text-green-400">{c.tdPositive}</td>
                          <td className="py-2 px-3 text-center text-white/50">×</td>
                          <td className="py-2 px-3 text-red-400">{c.tdNegative}</td>
                          <td className="py-2 px-3 text-center text-white/50">=</td>
                          <td className="py-2 px-3 text-red-400 font-bold">{c.tdNegative}</td>
                        </tr>
                        <tr className="border-b border-white/10">
                          <td className="py-2 px-3 text-red-400">{c.tdNegative}</td>
                          <td className="py-2 px-3 text-center text-white/50">×</td>
                          <td className="py-2 px-3 text-green-400">{c.tdPositive}</td>
                          <td className="py-2 px-3 text-center text-white/50">=</td>
                          <td className="py-2 px-3 text-red-400 font-bold">{c.tdNegative}</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 text-red-400">{c.tdNegative}</td>
                          <td className="py-2 px-3 text-center text-white/50">×</td>
                          <td className="py-2 px-3 text-red-400">{c.tdNegative}</td>
                          <td className="py-2 px-3 text-center text-white/50">=</td>
                          <td className="py-2 px-3 text-green-400 font-bold">{c.tdPositive}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section: Contoh Soal */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("contoh")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Calculator className="w-5 h-5 text-blue-400" />
                <span className="font-body font-semibold text-white">{c.secContohTitle}</span>
              </div>
              {expandedSections.includes("contoh") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("contoh") && (
              <div className="px-5 pb-5 space-y-6">
                {/* Contoh 1 */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{c.badgeEasy}</span>
                    <span className="font-body font-semibold text-white">{c.ex1}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">{c.exQLabel}</p>
                    <div className="space-y-1 ml-4">
                      <p className="text-white/80">a. <InlineMath math="6 \times (-10)" /></p>
                      <p className="text-white/80">b. <InlineMath math="-4 \times 7" /></p>
                      <p className="text-white/80">c. <InlineMath math="-8 \times (-12)" /></p>
                    </div>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-4 font-body text-sm text-white/80">
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">a. <InlineMath math="6 \times (-10)" /></p>
                        <p className="mb-1"><strong>{c.ruleLabel}</strong> {c.rulePosNeg}</p>
                        <BlockMath math="6 \times (-10) = -(6 \times 10) = -60" />
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="-60" /></p>
                      </div>
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">b. <InlineMath math="-4 \times 7" /></p>
                        <p className="mb-1"><strong>{c.ruleLabel}</strong> {c.ruleNegPos}</p>
                        <BlockMath math="-4 \times 7 = -(4 \times 7) = -28" />
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="-28" /></p>
                      </div>
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">c. <InlineMath math="-8 \times (-12)" /></p>
                        <p className="mb-1"><strong>{c.ruleLabel}</strong> {c.ruleNegNeg}</p>
                        <BlockMath math="-8 \times (-12) = 8 \times 12 = 96" />
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="96" /></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contoh 2 */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{c.badgeMedium}</span>
                    <span className="font-body font-semibold text-white">{c.ex2}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">{c.exQLabel}</p>
                    <div className="space-y-1 ml-4">
                      <p className="text-white/80">a. <InlineMath math="9 \times [2 \times (-12)]" /></p>
                      <p className="text-white/80">b. <InlineMath math="12 \times [8 + (-19)]" /></p>
                      <p className="text-white/80">c. <InlineMath math="(-7 \times 3) \times (-8)" /></p>
                    </div>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-4 font-body text-sm text-white/80">
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">a. <InlineMath math="9 \times [2 \times (-12)]" /></p>
                        <p className="mb-1"><strong>{c.step1}</strong> {c.ex2aS1}</p>
                        <BlockMath math="2 \times (-12) = -24" />
                        <p className="mb-1"><strong>{c.step2}</strong> {c.ex2aS2}</p>
                        <BlockMath math="9 \times (-24) = -216" />
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="-216" /></p>
                      </div>
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">b. <InlineMath math="12 \times [8 + (-19)]" /></p>
                        <p className="mb-1"><strong>{c.step1}</strong> {c.ex2bS1}</p>
                        <BlockMath math="8 + (-19) = 8 - 19 = -11" />
                        <p className="mb-1"><strong>{c.step2}</strong> {c.ex2bS2}</p>
                        <BlockMath math="12 \times (-11) = -132" />
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="-132" /></p>
                      </div>
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">c. <InlineMath math="(-7 \times 3) \times (-8)" /></p>
                        <p className="mb-1"><strong>{c.step1}</strong> {c.ex2cS1}</p>
                        <BlockMath math="-7 \times 3 = -21" />
                        <p className="mb-1"><strong>{c.step2}</strong> {c.ex2cS2}</p>
                        <BlockMath math="(-21) \times (-8) = 168" />
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="168" /></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contoh 3 - Soal Cerita */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{c.badgeHard}</span>
                    <span className="font-body font-semibold text-white">{c.ex3}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">{c.ex3Q}</p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{c.step1}</strong> {c.ex3S1}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{c.ex3DropsLabel}</p>
                        <BlockMath math={c.katexEx3Drops} />
                      </div>
                      <p><strong>{c.step2}</strong> {c.ex3S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{c.ex3TotalLabel}</p>
                        <BlockMath math={c.katexEx3Total} />
                      </div>
                      <p><strong>{c.step3}</strong> {c.ex3S3}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{c.ex3FinalLabel}</p>
                        <BlockMath math={c.katexEx3Final} />
                      </div>
                      <p className="text-primary font-semibold">
                        {c.ex3Answer} <InlineMath math="-2\\,\\mathrm{^\\circ C}" />.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contoh 4 - Bonus */}
                <div className="border-l-4 border-purple-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-2 py-1 rounded">{c.badgeBonus}</span>
                    <span className="font-body font-semibold text-white">{c.ex4}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">
                      {c.ex4QLabel} <InlineMath math="-4 \times [5 \times (-6)]" /> {c.ex4QAnd} <InlineMath math="[10 + (-24)] \times (-9)" />
                    </p>
                  </div>
                  <div className="bg-purple-500/5 border border-purple-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-purple-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-4 font-body text-sm text-white/80">
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2"><InlineMath math="-4 \times [5 \times (-6)]" /></p>
                        <p className="mb-1"><strong>{c.step1}</strong> <InlineMath math="5 \times (-6) = -30" /></p>
                        <p className="mb-1"><strong>{c.step2}</strong> <InlineMath math="-4 \times (-30) = 120" /></p>
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="120" /></p>
                      </div>
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2"><InlineMath math="[10 + (-24)] \times (-9)" /></p>
                        <p className="mb-1"><strong>{c.step1}</strong> <InlineMath math="10 + (-24) = 10 - 24 = -14" /></p>
                        <p className="mb-1"><strong>{c.step2}</strong> <InlineMath math="(-14) \times (-9) = 126" /></p>
                        <p className="text-primary font-semibold">{c.answerLabel} <InlineMath math="126" /></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section: Sifat-Sifat Perkalian */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("sifatPerkalian")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <span className="font-body font-semibold text-white">{c.secSifatTitle}</span>
              </div>
              {expandedSections.includes("sifatPerkalian") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("sifatPerkalian") && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-cyan-300 mb-2">{c.prop1Title}</p>
                  <p className="font-body text-sm text-white/80 mb-3">{c.prop1Desc}</p>
                  <div className="bg-slate-900/50 rounded p-3 mb-3">
                    <BlockMath math="a \times b = b \times a" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                    <div className="bg-slate-900/50 rounded p-2 text-center">
                      <span className="text-cyan-300"><InlineMath math="3 \times (-5) = -15" /></span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 text-center">
                      <span className="text-cyan-300"><InlineMath math="(-5) \times 3 = -15" /></span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-blue-300 mb-2">{c.prop2Title}</p>
                  <p className="font-body text-sm text-white/80 mb-3">
                    {c.prop2DescA} <strong className="text-primary">1</strong> {c.prop2DescB}
                  </p>
                  <div className="bg-slate-900/50 rounded p-3 mb-3">
                    <BlockMath math="a \times 1 = 1 \times a = a" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                    <div className="bg-slate-900/50 rounded p-2 text-center">
                      <span className="text-blue-300"><InlineMath math="(-7) \times 1 = -7" /></span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 text-center">
                      <span className="text-blue-300"><InlineMath math="1 \times 15 = 15" /></span>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-2">{c.prop3Title}</p>
                  <p className="font-body text-sm text-white/80 mb-3">{c.prop3Desc}</p>
                  <div className="bg-slate-900/50 rounded p-3 mb-3">
                    <BlockMath math="(a \times b) \times c = a \times (b \times c)" />
                  </div>
                  <div className="bg-slate-900/50 rounded p-3">
                    <p className="text-white/60 text-xs mb-1">{c.exampleLabel}</p>
                    <BlockMath math="(2 \times (-3)) \times 4 = 2 \times ((-3) \times 4)" />
                    <BlockMath math="(-6) \times 4 = 2 \times (-12) = -24 \checkmark" />
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2">{c.prop4Title}</p>
                  <p className="font-body text-sm text-white/80 mb-3">{c.prop4Desc}</p>
                  <div className="bg-slate-900/50 rounded p-3 mb-3">
                    <BlockMath math={c.katexClosure} />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                    <div className="bg-slate-900/50 rounded p-2 text-center">
                      <span className="text-green-300"><InlineMath math="(-4) \times 6 = -24 \in \mathbb{Z}" /></span>
                    </div>
                    <div className="bg-slate-900/50 rounded p-2 text-center">
                      <span className="text-green-300"><InlineMath math="(-9) \times (-3) = 27 \in \mathbb{Z}" /></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section: Kesimpulan */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("kesimpulan")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-primary" />
                <span className="font-body font-semibold text-white">{c.secKesimpulanTitle}</span>
              </div>
              {expandedSections.includes("kesimpulan") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("kesimpulan") && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-bold text-cyan-300 mb-3">{c.signRuleConcTitle}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 bg-slate-900/50 rounded p-3">
                      <span className="text-green-400 font-mono text-sm font-bold w-36">(+) × (+)</span>
                      <span className="text-white/50">=</span>
                      <span className="text-green-400 font-bold">{c.tdPositive}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-900/50 rounded p-3">
                      <span className="text-orange-400 font-mono text-sm font-bold w-36">(+) × (−)</span>
                      <span className="text-white/50">=</span>
                      <span className="text-red-400 font-bold">{c.tdNegative}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-900/50 rounded p-3">
                      <span className="text-orange-400 font-mono text-sm font-bold w-36">(−) × (+)</span>
                      <span className="text-white/50">=</span>
                      <span className="text-red-400 font-bold">{c.tdNegative}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-900/50 rounded p-3">
                      <span className="text-yellow-400 font-mono text-sm font-bold w-36">(−) × (−)</span>
                      <span className="text-white/50">=</span>
                      <span className="text-green-400 font-bold">{c.tdPositive}</span>
                    </div>
                  </div>
                  <div className="bg-slate-900/60 rounded p-3 mt-3">
                    <p className="text-white/70 text-xs text-center"><strong className="text-cyan-300">{c.memoBold}</strong> {c.memoText}</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-bold text-purple-300 mb-3">{c.propSummaryTitle}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex gap-2 items-start">
                      <span className="text-cyan-400 font-bold min-w-fit">{c.commLabel}</span>
                      <span className="text-white/80"><InlineMath math="a \times b = b \times a" /></span>
                    </div>
                    <div className="flex gap-2 items-start">
                      <span className="text-blue-400 font-bold min-w-fit">{c.identLabel}</span>
                      <span className="text-white/80"><InlineMath math="a \times 1 = a" /></span>
                    </div>
                    <div className="flex gap-2 items-start">
                      <span className="text-purple-400 font-bold min-w-fit">{c.assocLabel}</span>
                      <span className="text-white/80"><InlineMath math="(a \times b) \times c = a \times (b \times c)" /></span>
                    </div>
                    <div className="flex gap-2 items-start">
                      <span className="text-green-400 font-bold min-w-fit">{c.closureLabel}</span>
                      <span className="text-white/80">{c.closureDesc}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-bold text-yellow-300 mb-3">{c.tipsSectionTitle}</p>
                  <div className="space-y-3">
                    <div className="flex gap-3 items-start">
                      <span className="text-yellow-400 font-bold text-lg leading-none">1.</span>
                      <p className="font-body text-sm text-white/80">
                        <strong className="text-yellow-300">{c.tip1Bold}</strong>{c.tip1Body}
                      </p>
                    </div>
                    <div className="flex gap-3 items-start">
                      <span className="text-yellow-400 font-bold text-lg leading-none">2.</span>
                      <p className="font-body text-sm text-white/80">
                        <strong className="text-yellow-300">{c.tip2Bold}</strong> {c.tip2Body}
                      </p>
                    </div>
                    <div className="flex gap-3 items-start">
                      <span className="text-yellow-400 font-bold text-lg leading-none">3.</span>
                      <p className="font-body text-sm text-white/80">
                        <strong className="text-yellow-300">{c.tip3Bold}</strong>{c.tip3Body}
                      </p>
                    </div>
                    <div className="flex gap-3 items-start">
                      <span className="text-yellow-400 font-bold text-lg leading-none">4.</span>
                      <p className="font-body text-sm text-white/80">
                        <strong className="text-yellow-300">{c.tip4Bold}</strong> {c.tip4Body}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ══ RANGKUMAN AKHIR HALAMAN ══ */}
          <div className="mt-2 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-600 px-5 py-4 text-center">
              <p className="font-display text-lg font-bold text-white tracking-wide">{c.summaryTitle}</p>
              <p className="font-body text-xs text-white/80 mt-0.5">{c.summarySubtitle}</p>
            </div>
            <div className="bg-slate-900/90 backdrop-blur px-5 py-5 space-y-5">

              {/* Aturan Tanda */}
              <div className="space-y-2">
                <p className="font-body text-xs font-bold text-violet-300 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-violet-500/30 border border-violet-500 flex items-center justify-center text-[10px]">1</span>
                  {c.sum1Title}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { kiri: "(+) × (+)", kanan: "= (+)", contoh: "4 × 3 = 12", color: "bg-green-900/50 border-green-500/40 text-green-200" },
                    { kiri: "(−) × (−)", kanan: "= (+)", contoh: "(−4) × (−3) = 12", color: "bg-cyan-900/50 border-cyan-500/40 text-cyan-200" },
                    { kiri: "(+) × (−)", kanan: "= (−)", contoh: "4 × (−3) = −12", color: "bg-red-900/50 border-red-500/40 text-red-200" },
                    { kiri: "(−) × (+)", kanan: "= (−)", contoh: "(−4) × 3 = −12", color: "bg-orange-900/50 border-orange-500/40 text-orange-200" },
                  ].map(({ kiri, kanan, contoh, color }) => (
                    <div key={kiri} className={`${color} border rounded-xl px-3 py-2`}>
                      <p className="font-mono text-xs font-bold">{kiri} {kanan}</p>
                      <p className="font-body text-[11px] text-white/55 mt-0.5">{contoh}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/30 border border-violet-500/40 rounded-xl px-4 py-3 text-center mt-1">
                  <p className="font-body text-xs font-bold text-violet-200">{c.quickFormulaLabel}</p>
                  <p className="font-body text-sm text-white/80 mt-1">
                    {c.qfSameWord} <strong className="text-green-300">{c.qfSame}</strong> {c.qfPosResult} <strong className="text-green-300">{c.qfPos}</strong>
                    {c.qfDiffSep} <strong className="text-red-300">{c.qfDiff}</strong> {c.qfNegResult} <strong className="text-red-300">{c.qfNeg}</strong>
                  </p>
                </div>
              </div>

              {/* Sifat-Sifat */}
              <div className="space-y-2">
                <p className="font-body text-xs font-bold text-fuchsia-300 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-fuchsia-500/30 border border-fuchsia-500 flex items-center justify-center text-[10px]">2</span>
                  {c.sum2Title}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { sifat: c.propKomutatif, rumus: "a × b = b × a", contoh: "3 × (−5) = (−5) × 3 = −15", color: "from-violet-900/50 to-violet-800/20 border-violet-500/40 text-violet-200" },
                    { sifat: c.propAsosiatif, rumus: "(a × b) × c = a × (b × c)", contoh: "(2 × 3) × (−4) = 2 × (3 × (−4)) = −24", color: "from-purple-900/50 to-purple-800/20 border-purple-500/40 text-purple-200" },
                    { sifat: c.propDistributif, rumus: "a × (b + c) = a × b + a × c", contoh: "3 × (4 + (−2)) = 3×4 + 3×(−2) = 6", color: "from-fuchsia-900/50 to-fuchsia-800/20 border-fuchsia-500/40 text-fuchsia-200" },
                    { sifat: c.propIdentitas, rumus: "a × 1 = 1 × a = a", contoh: "(−7) × 1 = −7", color: "from-pink-900/50 to-pink-800/20 border-pink-500/40 text-pink-200" },
                    { sifat: c.propNol, rumus: "a × 0 = 0 × a = 0", contoh: "(−100) × 0 = 0", color: "from-slate-800/70 to-slate-700/30 border-slate-500/40 text-slate-200" },
                  ].map(({ sifat, rumus, contoh, color }) => (
                    <div key={sifat} className={`bg-gradient-to-r ${color} border rounded-xl px-4 py-2.5 flex gap-3 items-start`}>
                      <div className="min-w-[90px]">
                        <p className="font-body text-xs font-bold">{sifat}</p>
                        <p className="font-mono text-[10px] text-white/50">{rumus}</p>
                      </div>
                      <p className="font-body text-xs text-white/60 border-l border-white/10 pl-3">{contoh}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips & Trik */}
              <div className="space-y-2">
                <p className="font-body text-xs font-bold text-yellow-300 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-yellow-500/30 border border-yellow-500 flex items-center justify-center text-[10px]">3</span>
                  {c.sum3Title}
                </p>
                <div className="space-y-2">
                  {[
                    { icon: "🔑", tip: c.trickSameSign, detail: c.trickSameSignDetail, color: "bg-violet-900/30 border-violet-500/30" },
                    { icon: "📊", tip: c.trickCountNeg, detail: c.trickCountNegDetail, color: "bg-purple-900/30 border-purple-500/30" },
                    { icon: "⚡", tip: c.trickDistrib, detail: c.trickDistribDetail, color: "bg-fuchsia-900/30 border-fuchsia-500/30" },
                    { icon: "✅", tip: c.trickVerify, detail: c.trickVerifyDetail, color: "bg-green-900/30 border-green-500/30" },
                  ].map(({ icon, tip, detail, color }) => (
                    <div key={tip} className={`${color} border rounded-xl p-3 flex gap-3`}>
                      <span className="text-xl shrink-0 mt-0.5">{icon}</span>
                      <div>
                        <p className="font-body text-xs font-bold text-white">{tip}</p>
                        <p className="font-body text-xs text-white/60 mt-0.5 leading-relaxed">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kesimpulan Final */}
              <div className="bg-gradient-to-br from-violet-500/20 via-purple-500/15 to-fuchsia-500/20 border border-white/20 rounded-2xl p-5 text-center space-y-3">
                <div className="text-3xl">⭐</div>
                <p className="font-display text-base font-bold text-white">{c.conclusionFinal}</p>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "ja" || language === "zh-CN" ? (
                    <>{c.conclusionBodyB}{c.conclusionBodyC}{c.conclusionBodyD}{c.conclusionBodyE}</>
                  ) : (
                    <>{c.conclusionBody}{" "}<strong className="text-violet-300">{c.conclusionBodyB}</strong>{c.conclusionBodyC}{" "}<strong className="text-yellow-300">{c.conclusionBodyD}</strong>{c.conclusionBodyE}</>
                  )}
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-1">
                  {c.tags.map(tag => (
                    <span key={tag} className="bg-white/10 border border-white/20 text-white/80 text-xs font-body px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <p className="font-display text-sm font-semibold text-yellow-300 mt-2">{c.nextLabel}</p>
              </div>

            </div>
          </div>

          {/* Tombol Navigasi */}
          <div className="flex justify-between mt-6">
            <button
              onClick={() => {
                playPopSound();
                navigate("/buku-animasi-matematika/bilangan-bulat/pengurangan");
              }}
              className="bg-card/80 backdrop-blur border border-border rounded-xl px-5 py-3 text-white/70 hover:text-white hover:border-primary/60 transition-all duration-300"
            >
              {c.prevBtn}
            </button>
            <button
              onClick={() => {
                playPopSound();
                navigate("/buku-animasi-matematika/bilangan-bulat");
              }}
              className="bg-primary/20 backdrop-blur border border-primary/60 rounded-xl px-5 py-3 text-primary hover:bg-primary/30 transition-all duration-300"
            >
              {c.backBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerkalianBilanganBulatPage;

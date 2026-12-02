import type { Language } from "@/contexts/LanguageContext";

const id = {
  title: "BANK SOAL – PERBANDINGAN",
  subtitle: "Soal dari seluruh subtopik Tugas-Latihan Mandiri Perbandingan",
  sourceNote: "Seluruh soal diambil langsung dari Tugas-Latihan Mandiri.",
  instruction: "Kerjakan soal-soal berikut lengkap dengan caranya.",
  sections: {
    general: "PERBANDINGAN UMUM",
    compound: "PERBANDINGAN BERTINGKAT",
    direct: "PERBANDINGAN SENILAI",
    scale: "SKALA",
    mixed: "PERBANDINGAN CAMPURAN",
  },
};

type Translation = typeof id;

const en: Translation = {
  title: "QUESTION BANK – RATIOS AND PROPORTIONS",
  subtitle: "Questions from all Independent Practice ratio subtopics",
  sourceNote: "All questions are taken directly from Independent Practice.",
  instruction: "Solve the following questions and show your work.",
  sections: {
    general: "GENERAL RATIOS",
    compound: "COMPOUND RATIOS",
    direct: "DIRECT PROPORTION",
    scale: "SCALE",
    mixed: "MIXED RATIO PROBLEMS",
  },
};

const msMY: Translation = {
  title: "BANK SOALAN – NISBAH",
  subtitle: "Soalan daripada semua subtajuk Latihan Kendiri Nisbah",
  sourceNote: "Semua soalan diambil terus daripada Latihan Kendiri.",
  instruction: "Selesaikan soalan berikut dengan menunjukkan langkah kerja.",
  sections: {
    general: "NISBAH UMUM",
    compound: "NISBAH BERTINGKAT",
    direct: "NISBAH SENILAI",
    scale: "SKALA",
    mixed: "NISBAH CAMPURAN",
  },
};

const ja: Translation = {
  title: "問題バンク – 比と比例",
  subtitle: "自主学習課題の比に関する全小単元から出題",
  sourceNote: "すべての問題は自主学習課題から直接掲載しています。",
  instruction: "次の問題を解き、解き方も示してください。",
  sections: {
    general: "比の基礎",
    compound: "連比",
    direct: "比例",
    scale: "縮尺",
    mixed: "比の応用問題",
  },
};

const zhCN: Translation = {
  title: "题库 – 比与比例",
  subtitle: "涵盖自主练习中比与比例的所有小主题",
  sourceNote: "所有题目均直接选自自主练习。",
  instruction: "请解答以下题目，并写出解题过程。",
  sections: {
    general: "比的基础",
    compound: "连比",
    direct: "正比例",
    scale: "比例尺",
    mixed: "混合比问题",
  },
};

const ru: Translation = {
  title: "БАНК ЗАДАЧ — ОТНОШЕНИЯ И ПРОПОРЦИИ",
  subtitle:
    "Задачи по всем подразделам самостоятельной практики по отношениям и пропорциям",
  sourceNote: "Все задачи взяты непосредственно из самостоятельной практики.",
  instruction: "Решите следующие задачи, показав ход решения.",
  sections: {
    general: "ОСНОВНЫЕ ОТНОШЕНИЯ",
    compound: "СЛОЖНЫЕ ОТНОШЕНИЯ",
    direct: "ПРЯМАЯ ПРОПОРЦИОНАЛЬНОСТЬ",
    scale: "МАСШТАБ",
    mixed: "СМЕШАННЫЕ ЗАДАЧИ НА ОТНОШЕНИЯ",
  },
};

export const PERBANDINGAN_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;

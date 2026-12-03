import type { Language } from "@/contexts/LanguageContext";

const id = {
  schoolLabel: "Bank Soal Matematika SMP",
  title: "BANK SOAL LINGKARAN",
  imageAlt: "Unsur-unsur lingkaran",
  subtitle:
    "Unsur · Keliling · Luas · Busur · Juring · Tembereng · Sudut Pusat & Keliling · Garis Singgung",
  summary:
    "100 Soal · UN / TKA / HOTS / ANBK / Literasi · PG + MCMA + Benar/Salah · Dengan Pembahasan",
  total: "Total",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  pg: "Pilihan Ganda",
  mcma: "PG Kompleks MCMA",
  trueFalse: "PG Kompleks B/S",
  mcmaShort: "MCMA",
  trueFalseShort: "B/S",
  filter: "Filter Soal",
  difficulty: "Tingkat Kesulitan:",
  type: "Tipe Soal:",
  all: "Semua",
  showing: "Menampilkan",
  of: "dari",
  questions: "soal",
  back: "Kembali ke Bank Soal",
  hideExplanation: "Sembunyikan Pembahasan",
  showExplanation: "Lihat Pembahasan",
  answer: "Jawaban",
  concept: "Konsep & Trik",
  steps: "Step by Step Penyelesaian",
  tips: "Tips",
  genericTip:
    "Kuasai konsep utama dan verifikasi jawaban dengan menggantinya kembali ke syarat soal.",
  conclusion: "Kesimpulan",
  conclusionPrefix: "Jadi, jawaban yang tepat adalah",
  conclusionFallback: "lihat kunci jawaban di atas",
  trueLabel: "Benar",
  falseLabel: "Salah",
};

type Translation = typeof id;

const enUI: Translation = {
  schoolLabel: "Junior High School Mathematics Question Bank",
  title: "CIRCLE QUESTION BANK",
  imageAlt: "Elements of a circle",
  subtitle:
    "Elements · Circumference · Area · Arcs · Sectors · Segments · Central & Inscribed Angles · Tangents",
  summary:
    "100 Questions · UN / TKA / HOTS / ANBK / Mathematical Literacy · PG + MCMA + True/False · With Explanations",
  total: "Total",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  pg: "Multiple Choice",
  mcma: "Complex MC - MCMA",
  trueFalse: "Complex MC - True/False",
  mcmaShort: "MCMA",
  trueFalseShort: "T/F",
  filter: "Filter Questions",
  difficulty: "Difficulty Level:",
  type: "Question Type:",
  all: "All",
  showing: "Showing",
  of: "of",
  questions: "questions",
  back: "Back to Question Bank",
  hideExplanation: "Hide Explanation",
  showExplanation: "View Explanation",
  answer: "Answer",
  concept: "Concept & Tips",
  steps: "Step-by-Step Solution",
  tips: "Tips",
  genericTip:
    "Review the key concept and verify the answer against the problem conditions.",
  conclusion: "Conclusion",
  conclusionPrefix: "Therefore, the correct answer is",
  conclusionFallback: "see the answer key above",
  trueLabel: "True",
  falseLabel: "False",
};

const msMYUI: Translation = {
  schoolLabel: "Bank Soalan Matematik Sekolah Menengah",
  title: "BANK SOALAN BULATAN",
  imageAlt: "Unsur-unsur bulatan",
  subtitle:
    "Unsur · Lilitan · Luas · Lengkok · Sektor · Tembereng · Sudut Pusat & Sudut Lilitan · Tangen",
  summary:
    "100 Soalan · UN / TKA / HOTS / ANBK / Literasi Matematik · PG + MCMA + Benar/Salah · Dengan Pembahasan",
  total: "Jumlah",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  pg: "Pilihan Berganda",
  mcma: "PG Kompleks MCMA",
  trueFalse: "PG Kompleks Benar/Salah",
  mcmaShort: "MCMA",
  trueFalseShort: "B/S",
  filter: "Tapis Soalan",
  difficulty: "Tahap Kesukaran:",
  type: "Jenis Soalan:",
  all: "Semua",
  showing: "Menunjukkan",
  of: "daripada",
  questions: "soalan",
  back: "Kembali ke Bank Soalan",
  hideExplanation: "Sembunyikan Pembahasan",
  showExplanation: "Lihat Pembahasan",
  answer: "Jawapan",
  concept: "Konsep & Petua",
  steps: "Langkah Penyelesaian",
  tips: "Petua",
  genericTip: "Kuasa konsep utama dan sahkan jawapan dengan syarat soalan.",
  conclusion: "Kesimpulan",
  conclusionPrefix: "Jadi, jawapan yang betul ialah",
  conclusionFallback: "lihat kunci jawapan di atas",
  trueLabel: "Benar",
  falseLabel: "Salah",
};

const jaUI: Translation = {
  schoolLabel: "中学校数学問題バンク",
  title: "円の問題バンク",
  imageAlt: "円の要素",
  subtitle:
    "円の要素 · 円周 · 面積 · 弧 · おうぎ形 · 弓形 · 中心角と円周角 · 接線",
  summary:
    "100問 · UN / TKA / HOTS / ANBK / 数学的リテラシー · 選択・複合・正誤 · 解説付き",
  total: "合計",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  pg: "選択問題",
  mcma: "複合選択問題 MCMA",
  trueFalse: "複合選択問題 正誤",
  mcmaShort: "MCMA",
  trueFalseShort: "正誤",
  filter: "問題を絞り込む",
  difficulty: "難易度:",
  type: "問題形式:",
  all: "すべて",
  showing: "表示中",
  of: "/",
  questions: "問",
  back: "問題バンクへ戻る",
  hideExplanation: "解説を隠す",
  showExplanation: "解説を見る",
  answer: "解答",
  concept: "ポイントとコツ",
  steps: "ステップごとの解説",
  tips: "ヒント",
  genericTip:
    "重要な概念を確認し、問題の条件に当てはめて解答を検証してください。",
  conclusion: "結論",
  conclusionPrefix: "したがって、正しい答えは",
  conclusionFallback: "上の解答キーを参照",
  trueLabel: "正しい",
  falseLabel: "誤り",
};

const zhCNUI: Translation = {
  schoolLabel: "初中数学题库",
  title: "圆题库",
  imageAlt: "圆的元素",
  subtitle: "圆的组成 · 周长 · 面积 · 弧 · 扇形 · 弓形 · 圆心角与圆周角 · 切线",
  summary:
    "100题 · UN / TKA / HOTS / ANBK / 数学素养 · 选择题 + MCMA + 对错题 · 附完整解析",
  total: "总数",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  pg: "选择题",
  mcma: "复杂选择题 MCMA",
  trueFalse: "复杂选择题 对错",
  mcmaShort: "MCMA",
  trueFalseShort: "对错",
  filter: "筛选题目",
  difficulty: "难度:",
  type: "题型:",
  all: "全部",
  showing: "显示",
  of: "/",
  questions: "题",
  back: "返回题库",
  hideExplanation: "隐藏解析",
  showExplanation: "查看解析",
  answer: "答案",
  concept: "概念与技巧",
  steps: "逐步解答",
  tips: "提示",
  genericTip: "掌握核心概念，并将答案代回题目条件中验证。",
  conclusion: "结论",
  conclusionPrefix: "因此，正确答案是",
  conclusionFallback: "请查看上面的答案",
  trueLabel: "对",
  falseLabel: "错",
};

const ruUI: Translation = {
  schoolLabel: "Банк задач по математике для средней школы",
  title: "БАНК ЗАДАЧ — ОКРУЖНОСТЬ",
  imageAlt: "Элементы окружности",
  subtitle:
    "Элементы · Длина окружности · Площадь · Дуги · Секторы · Сегменты · Центральные и вписанные углы · Касательные",
  summary:
    "100 задач · UN / TKA / HOTS / ANBK / Математическая грамотность · Выбор + MCMA + Верно/Неверно · С решениями",
  total: "Всего",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  pg: "Одиночный выбор",
  mcma: "Сложный выбор MCMA",
  trueFalse: "Сложный выбор Верно/Неверно",
  mcmaShort: "MCMA",
  trueFalseShort: "В/Н",
  filter: "Фильтр задач",
  difficulty: "Уровень сложности:",
  type: "Тип задачи:",
  all: "Все",
  showing: "Показано",
  of: "из",
  questions: "задач",
  back: "Назад к банку задач",
  hideExplanation: "Скрыть решение",
  showExplanation: "Показать решение",
  answer: "Ответ",
  concept: "Концепция и советы",
  steps: "Решение по шагам",
  tips: "Совет",
  genericTip: "Повторите ключевое понятие и проверьте ответ по условию задачи.",
  conclusion: "Вывод",
  conclusionPrefix: "Следовательно, правильный ответ:",
  conclusionFallback: "см. ключ ответа выше",
  trueLabel: "Верно",
  falseLabel: "Неверно",
};

export const LINGKARAN_TRANSLATIONS = {
  id,
  en: enUI,
  "ms-MY": msMYUI,
  ja: jaUI,
  "zh-CN": zhCNUI,
  ru: ruUI,
} satisfies Record<Language, Translation>;

export type LingkaranQuestionTranslation = {
  category: string;
  question: string;
  options: string[];
  correctAnswer: string;
  concept: string;
  steps: string[];
};

const createQuestions = (
  rows: Array<
    Omit<LingkaranQuestionTranslation, "correctAnswer"> & {
      correctOption: number;
    }
  >,
) =>
  rows.reduce<Record<number, LingkaranQuestionTranslation>>(
    (result, row, index) => {
      const { correctOption, ...item } = row;
      result[index + 1] = {
        ...item,
        correctAnswer: row.options[correctOption],
      };
      return result;
    },
    {},
  );

const easyEn = createQuestions([
  {
    category: "Elements of a Circle",
    question:
      "For questions 1–11, examine the circle below.\n\nWhich segments are radii?",
    options: [
      "A. OA, OB",
      "B. OA, OB, OC, OD",
      "C. AB, OC, OD",
      "D. OC, OD, AB",
    ],
    correctOption: 1,
    concept: "A radius joins the center to a point on the circle.",
    steps: [
      "O is the center.",
      "OA, OB, OC, and OD join O to points on the circle.",
      "All four are radii.",
    ],
  },
  {
    category: "Elements of a Circle",
    question:
      "Examine the circle with center O.\n\nWhich segment is a diameter?",
    options: ["A. OA", "B. OB", "C. AB", "D. CB"],
    correctOption: 2,
    concept: "A diameter is a chord passing through the center.",
    steps: [
      "A diameter joins two points on the circle through O.",
      "AB passes through O.",
      "OA and OB are radii, not diameters.",
    ],
  },
  {
    category: "Elements of a Circle",
    question: "Examine the circle with center O.\n\nWhich segments are chords?",
    options: [
      "A. OA, OB, OC",
      "B. CB, CD, AD",
      "C. OC, OD, AB",
      "D. AB, OC, OD",
    ],
    correctOption: 1,
    concept:
      "A chord joins two points on a circle without passing through the center.",
    steps: [
      "CB, CD, and AD join two points on the circle.",
      "Each does not pass through O.",
      "AB passes through O and is a diameter.",
    ],
  },
  {
    category: "Elements of a Circle",
    question: "Examine the circle with center O.\n\nWhich arc is the longest?",
    options: [
      "A. Minor arc CB",
      "B. Arc BD",
      "C. Arc AB through C",
      "D. Arc CD",
    ],
    correctOption: 2,
    concept: "A semicircle, 180°, is longer than the smaller arcs shown.",
    steps: [
      "Minor arc CB is short.",
      "Arc AB through C is a semicircle.",
      "It is the longest of the options.",
    ],
  },
  {
    category: "Elements of a Circle",
    question:
      "Examine the circle with center O.\n\nRegion I, colored blue-green, is a ...",
    options: ["A. Sector", "B. Segment", "C. Diameter", "D. Apothem"],
    correctOption: 1,
    concept: "A segment is bounded by a chord and its corresponding arc.",
    steps: [
      "Region I is bounded by chord CB and arc CB.",
      "That region is a segment.",
      "It is not bounded by two radii.",
    ],
  },
  {
    category: "Elements of a Circle",
    question:
      "Examine the circle with center O.\n\nRegion II, colored purple, is a ...",
    options: ["A. Segment", "B. Arc", "C. Sector", "D. Diameter"],
    correctOption: 2,
    concept: "A sector is bounded by two radii and the intercepted arc.",
    steps: [
      "Region II is bounded by OB, OD, and arc BD.",
      "Two radii and an arc form a sector.",
      "Region II is sector BOD.",
    ],
  },
  {
    category: "Elements of a Circle",
    question: "Examine the circle with center O.\n\nWhich sector is largest?",
    options: [
      "A. Sector BOD",
      "B. Sector COB",
      "C. Sector AOC",
      "D. Sector COD",
    ],
    correctOption: 2,
    concept: "A larger central angle gives a larger sector area.",
    steps: [
      "Sector AOC is the large sector shown.",
      "Its central angle is larger than the other sectors.",
      "AOC is the largest sector.",
    ],
  },
  {
    category: "Elements of a Circle",
    question: "Examine the circle with center O.\n\nLine OE is ...",
    options: ["A. A radius", "B. A diameter", "C. A chord", "D. An apothem"],
    correctOption: 3,
    concept:
      "An apothem is perpendicular to a chord and joins the chord to the center.",
    steps: [
      "OE starts at O and meets chord AD perpendicularly.",
      "A perpendicular segment from the center to a chord is an apothem.",
      "OE is an apothem.",
    ],
  },
  {
    category: "Elements of a Circle",
    question:
      "Examine the circle with center O.\n\nWhich is the longest chord?",
    options: ["A. CB", "B. CD", "C. AD", "D. AB"],
    correctOption: 3,
    concept: "The longest chord in a circle is its diameter.",
    steps: [
      "AB connects A and B through O.",
      "AB is a diameter.",
      "The diameter is the longest chord.",
    ],
  },
  {
    category: "Elements of a Circle",
    question:
      "Examine the circle with center O.\n\nName one central angle in the diagram.",
    options: ["A. ∠CAD", "B. ∠CBD", "C. ∠BOD", "D. ∠ADB"],
    correctOption: 2,
    concept: "A central angle has its vertex at the center.",
    steps: [
      "∠BOD has vertex O.",
      "Its sides are radii OB and OD.",
      "It is a central angle.",
    ],
  },
  {
    category: "Elements of a Circle",
    question:
      "Examine the circle with center O.\n\nName one inscribed angle in the diagram.",
    options: ["A. ∠BOD", "B. ∠AOC", "C. ∠COB", "D. ∠CAD"],
    correctOption: 3,
    concept: "An inscribed angle has its vertex on the circle.",
    steps: [
      "∠CAD has vertex A on the circle.",
      "Its sides AC and AD are chords.",
      "It is an inscribed angle.",
    ],
  },
]);

const easyMsMY = createQuestions([
  {
    category: "Unsur Bulatan",
    question:
      "Untuk soalan 1–11, perhatikan bulatan di bawah.\n\nGarisan manakah merupakan jejari?",
    options: [
      "A. OA, OB",
      "B. OA, OB, OC, OD",
      "C. AB, OC, OD",
      "D. OC, OD, AB",
    ],
    correctOption: 1,
    concept:
      "Jejari ialah ruas garis yang menghubungkan pusat dengan satu titik pada bulatan.",
    steps: [
      "O ialah pusat bulatan.",
      "OA, OB, OC dan OD menghubungkan O dengan titik pada bulatan.",
      "Keempat-empatnya ialah jejari.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nGarisan manakah ialah diameter?",
    options: ["A. OA", "B. OB", "C. AB", "D. CB"],
    correctOption: 2,
    concept: "Diameter ialah perentas yang melalui pusat bulatan.",
    steps: [
      "Diameter menghubungkan dua titik pada bulatan melalui O.",
      "AB melalui O.",
      "OA dan OB ialah jejari.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nGarisan manakah merupakan perentas?",
    options: [
      "A. OA, OB, OC",
      "B. CB, CD, AD",
      "C. OC, OD, AB",
      "D. AB, OC, OD",
    ],
    correctOption: 1,
    concept:
      "Perentas menghubungkan dua titik pada bulatan tanpa melalui pusat.",
    steps: [
      "CB, CD dan AD menghubungkan dua titik pada bulatan.",
      "Masing-masing tidak melalui O.",
      "AB melalui O dan ialah diameter.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nLengkok manakah paling panjang?",
    options: [
      "A. Lengkok kecil CB",
      "B. Lengkok BD",
      "C. Lengkok AB melalui C",
      "D. Lengkok CD",
    ],
    correctOption: 2,
    concept:
      "Separuh bulatan ialah lengkok paling panjang antara pilihan yang diberikan.",
    steps: [
      "Lengkok CB relatif pendek.",
      "Lengkok AB melalui C ialah separuh bulatan.",
      "Ia merupakan lengkok paling panjang.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nRantau I berwarna biru kehijauan ialah ...",
    options: ["A. Sektor", "B. Tembereng", "C. Diameter", "D. Apotema"],
    correctOption: 1,
    concept: "Tembereng dibatasi oleh perentas dan lengkok yang sepadan.",
    steps: [
      "Rantau I dibatasi oleh perentas CB dan lengkok CB.",
      "Daerah itu ialah tembereng.",
      "Ia tidak dibatasi oleh dua jejari.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nRantau II berwarna ungu ialah ...",
    options: ["A. Tembereng", "B. Lengkok", "C. Sektor", "D. Diameter"],
    correctOption: 2,
    concept: "Sektor dibatasi oleh dua jejari dan lengkok yang dicakupnya.",
    steps: [
      "Rantau II dibatasi oleh OB, OD dan lengkok BD.",
      "Dua jejari dan satu lengkok membentuk sektor.",
      "Rantau II ialah sektor BOD.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question: "Perhatikan bulatan berpusat O.\n\nSektor manakah paling besar?",
    options: [
      "A. Sektor BOD",
      "B. Sektor COB",
      "C. Sektor AOC",
      "D. Sektor COD",
    ],
    correctOption: 2,
    concept:
      "Sudut pusat yang lebih besar menghasilkan sektor yang lebih besar.",
    steps: [
      "Sektor AOC ialah sektor besar.",
      "Sudut pusatnya lebih besar daripada sektor lain.",
      "AOC ialah sektor terbesar.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question: "Perhatikan bulatan berpusat O.\n\nGarisan OE ialah ...",
    options: ["A. Jejari", "B. Diameter", "C. Perentas", "D. Apotema"],
    correctOption: 3,
    concept:
      "Apotema ialah garis dari pusat yang berserenjang dengan perentas.",
    steps: [
      "OE bermula dari O dan bertemu perentas AD secara berserenjang.",
      "Garis sedemikian ialah apotema.",
      "OE ialah apotema.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nPerentas terpanjang ditunjukkan oleh ...",
    options: ["A. CB", "B. CD", "C. AD", "D. AB"],
    correctOption: 3,
    concept: "Perentas terpanjang dalam bulatan ialah diameter.",
    steps: [
      "AB menghubungkan A dan B melalui O.",
      "AB ialah diameter.",
      "Diameter ialah perentas terpanjang.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nNamakan satu sudut pusat dalam rajah.",
    options: ["A. ∠CAD", "B. ∠CBD", "C. ∠BOD", "D. ∠ADB"],
    correctOption: 2,
    concept: "Sudut pusat mempunyai bucu di pusat bulatan.",
    steps: [
      "∠BOD mempunyai bucu O.",
      "Kakinya ialah jejari OB dan OD.",
      "Ia ialah sudut pusat.",
    ],
  },
  {
    category: "Unsur Bulatan",
    question:
      "Perhatikan bulatan berpusat O.\n\nNamakan satu sudut lilitan dalam rajah.",
    options: ["A. ∠BOD", "B. ∠AOC", "C. ∠COB", "D. ∠CAD"],
    correctOption: 3,
    concept: "Sudut lilitan mempunyai bucu pada lilitan bulatan.",
    steps: [
      "∠CAD mempunyai bucu A pada bulatan.",
      "Kakinya AC dan AD ialah perentas.",
      "Ia ialah sudut lilitan.",
    ],
  },
]);

const easyJa = createQuestions([
  {
    category: "円の要素",
    question: "問題1～11では、下の円を見てください。\n\n半径はどの線分ですか？",
    options: [
      "A. OA, OB",
      "B. OA, OB, OC, OD",
      "C. AB, OC, OD",
      "D. OC, OD, AB",
    ],
    correctOption: 1,
    concept: "半径は円の中心と円周上の点を結ぶ線分です。",
    steps: [
      "Oは中心です。",
      "OA、OB、OC、ODは中心を円周上の点につなぎます。",
      "4本すべてが半径です。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n直径はどの線分ですか？",
    options: ["A. OA", "B. OB", "C. AB", "D. CB"],
    correctOption: 2,
    concept: "直径は中心を通る弦です。",
    steps: [
      "直径は円周上の2点を中心Oを通って結びます。",
      "ABはOを通ります。",
      "OAとOBは半径です。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n弦はどの線分ですか？",
    options: [
      "A. OA, OB, OC",
      "B. CB, CD, AD",
      "C. OC, OD, AB",
      "D. AB, OC, OD",
    ],
    correctOption: 1,
    concept: "弦は中心を通らず円周上の2点を結ぶ線分です。",
    steps: [
      "CB、CD、ADは円周上の2点を結びます。",
      "いずれもOを通りません。",
      "ABは直径です。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n最も長い弧はどれですか？",
    options: ["A. 小さい弧CB", "B. 弧BD", "C. Cを通る弧AB", "D. 弧CD"],
    correctOption: 2,
    concept: "半円は選択肢の中で最も長い弧です。",
    steps: [
      "弧CBは短いです。",
      "Cを通る弧ABは半円です。",
      "この弧が最も長いです。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n青緑色の領域Iは何ですか？",
    options: ["A. おうぎ形", "B. 弓形", "C. 直径", "D. 片心距"],
    correctOption: 1,
    concept: "弓形は弦と対応する弧で囲まれた領域です。",
    steps: [
      "領域Iは弦CBと弧CBで囲まれています。",
      "この領域は弓形です。",
      "2本の半径で囲まれていません。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n紫色の領域IIは何ですか？",
    options: ["A. 弓形", "B. 弧", "C. おうぎ形", "D. 直径"],
    correctOption: 2,
    concept: "おうぎ形は2本の半径とその間の弧で囲まれます。",
    steps: [
      "領域IIはOB、OD、弧BDで囲まれています。",
      "2本の半径と弧が、おうぎ形を作ります。",
      "領域IIはおうぎ形BODです。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n最も大きなおうぎ形はどれですか？",
    options: [
      "A. おうぎ形BOD",
      "B. おうぎ形COB",
      "C. おうぎ形AOC",
      "D. おうぎ形COD",
    ],
    correctOption: 2,
    concept: "中心角が大きいほど、おうぎ形は大きくなります。",
    steps: [
      "おうぎ形AOCは図の大きい部分です。",
      "中心角は他のおうぎ形より大きいです。",
      "AOCが最大です。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n線分OEは何ですか？",
    options: ["A. 半径", "B. 直径", "C. 弦", "D. 片心距"],
    correctOption: 3,
    concept: "片心距は弦に垂直な中心からの線分です。",
    steps: [
      "OEはOから弦ADに垂直に引かれています。",
      "中心から弦へ垂直に引いた線は片心距です。",
      "OEは片心距です。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n最も長い弦はどれですか？",
    options: ["A. CB", "B. CD", "C. AD", "D. AB"],
    correctOption: 3,
    concept: "円で最も長い弦は直径です。",
    steps: [
      "ABはOを通ってAとBを結びます。",
      "ABは直径です。",
      "直径が最も長い弦です。",
    ],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n図にある中心角を一つ答えなさい。",
    options: ["A. ∠CAD", "B. ∠CBD", "C. ∠BOD", "D. ∠ADB"],
    correctOption: 2,
    concept: "中心角の頂点は円の中心です。",
    steps: ["∠BODの頂点はOです。", "辺はOBとODです。", "これは中心角です。"],
  },
  {
    category: "円の要素",
    question: "中心Oの円を見てください。\n\n図にある円周角を一つ答えなさい。",
    options: ["A. ∠BOD", "B. ∠AOC", "C. ∠COB", "D. ∠CAD"],
    correctOption: 3,
    concept: "円周角の頂点は円周上にあります。",
    steps: [
      "∠CADの頂点Aは円周上にあります。",
      "辺ACとADは弦です。",
      "これは円周角です。",
    ],
  },
]);

const easyZhCN = createQuestions([
  {
    category: "圆的元素",
    question: "对于第1至11题，请观察下面的圆。\n\n哪些线段是半径？",
    options: [
      "A. OA, OB",
      "B. OA, OB, OC, OD",
      "C. AB, OC, OD",
      "D. OC, OD, AB",
    ],
    correctOption: 1,
    concept: "半径是连接圆心与圆上一点的线段。",
    steps: [
      "O是圆心。",
      "OA、OB、OC、OD连接圆心与圆上的点。",
      "四条线段都是半径。",
    ],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n哪条线段是直径？",
    options: ["A. OA", "B. OB", "C. AB", "D. CB"],
    correctOption: 2,
    concept: "直径是经过圆心的弦。",
    steps: ["直径连接圆上的两点并经过O。", "AB经过O。", "OA和OB是半径。"],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n哪些线段是弦？",
    options: [
      "A. OA, OB, OC",
      "B. CB, CD, AD",
      "C. OC, OD, AB",
      "D. AB, OC, OD",
    ],
    correctOption: 1,
    concept: "弦连接圆上的两点且不经过圆心。",
    steps: [
      "CB、CD、AD连接圆上的两点。",
      "它们都不经过O。",
      "AB经过O，是直径。",
    ],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n哪条弧最长？",
    options: ["A. 小弧CB", "B. 弧BD", "C. 经过C的弧AB", "D. 弧CD"],
    correctOption: 2,
    concept: "半圆的弧最长。",
    steps: ["弧CB较短。", "经过C的弧AB是半圆。", "它是最长的弧。"],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n蓝绿色的区域I是 ...",
    options: ["A. 扇形", "B. 弓形", "C. 直径", "D. 半径到弦的垂线"],
    correctOption: 1,
    concept: "弓形由一条弦和对应的弧围成。",
    steps: [
      "区域I由弦CB和弧CB围成。",
      "该区域是弓形。",
      "它不是由两条半径围成的扇形。",
    ],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n紫色的区域II是 ...",
    options: ["A. 弓形", "B. 弧", "C. 扇形", "D. 直径"],
    correctOption: 2,
    concept: "扇形由两条半径和所夹的弧围成。",
    steps: [
      "区域II由OB、OD和弧BD围成。",
      "两条半径加弧构成扇形。",
      "区域II是扇形BOD。",
    ],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n哪个扇形最大？",
    options: ["A. 扇形BOD", "B. 扇形COB", "C. 扇形AOC", "D. 扇形COD"],
    correctOption: 2,
    concept: "圆心角越大，扇形越大。",
    steps: [
      "扇形AOC是图中的大扇形。",
      "它的圆心角比其他扇形大。",
      "AOC是最大扇形。",
    ],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n线段OE是什么？",
    options: ["A. 半径", "B. 直径", "C. 弦", "D. 中心距"],
    correctOption: 3,
    concept: "中心距是从圆心向弦作的垂线段。",
    steps: [
      "OE从O垂直连接弦AD。",
      "圆心到弦的垂线称为中心距。",
      "OE是中心距。",
    ],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n最长的弦是哪条？",
    options: ["A. CB", "B. CD", "C. AD", "D. AB"],
    correctOption: 3,
    concept: "圆中最长的弦是直径。",
    steps: ["AB经过O连接A和B。", "AB是直径。", "直径是最长的弦。"],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n写出图中的一个圆心角。",
    options: ["A. ∠CAD", "B. ∠CBD", "C. ∠BOD", "D. ∠ADB"],
    correctOption: 2,
    concept: "圆心角的顶点在圆心。",
    steps: ["∠BOD的顶点是O。", "两边是OB和OD。", "这是圆心角。"],
  },
  {
    category: "圆的元素",
    question: "观察以O为圆心的圆。\n\n写出图中的一个圆周角。",
    options: ["A. ∠BOD", "B. ∠AOC", "C. ∠COB", "D. ∠CAD"],
    correctOption: 3,
    concept: "圆周角的顶点在圆周上。",
    steps: ["∠CAD的顶点A在圆周上。", "两边AC和AD是弦。", "这是圆周角。"],
  },
]);

const easyRu = createQuestions([
  {
    category: "Элементы окружности",
    question:
      "Для задач 1–11 рассмотрите окружность ниже.\n\nКакие отрезки являются радиусами?",
    options: [
      "A. OA, OB",
      "B. OA, OB, OC, OD",
      "C. AB, OC, OD",
      "D. OC, OD, AB",
    ],
    correctOption: 1,
    concept: "Радиус соединяет центр окружности с точкой на окружности.",
    steps: [
      "O — центр окружности.",
      "OA, OB, OC и OD соединяют O с точками окружности.",
      "Все четыре отрезка являются радиусами.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nКакой отрезок является диаметром?",
    options: ["A. OA", "B. OB", "C. AB", "D. CB"],
    correctOption: 2,
    concept: "Диаметр — это хорда, проходящая через центр.",
    steps: [
      "Диаметр соединяет две точки окружности через O.",
      "AB проходит через O.",
      "OA и OB — радиусы.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nКакие отрезки являются хордами?",
    options: [
      "A. OA, OB, OC",
      "B. CB, CD, AD",
      "C. OC, OD, AB",
      "D. AB, OC, OD",
    ],
    correctOption: 1,
    concept: "Хорда соединяет две точки окружности, не проходя через центр.",
    steps: [
      "CB, CD и AD соединяют две точки окружности.",
      "Ни одна из них не проходит через O.",
      "AB проходит через O и является диаметром.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nКакая дуга самая длинная?",
    options: [
      "A. Малая дуга CB",
      "B. Дуга BD",
      "C. Дуга AB через C",
      "D. Дуга CD",
    ],
    correctOption: 2,
    concept: "Полуокружность является самой длинной дугой среди вариантов.",
    steps: [
      "Дуга CB короткая.",
      "Дуга AB через C является полуокружностью.",
      "Она самая длинная.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nОбласть I синево-зелёного цвета является ...",
    options: ["A. Сектором", "B. Сегментом", "C. Диаметром", "D. Апофемой"],
    correctOption: 1,
    concept: "Сегмент ограничен хордой и соответствующей дугой.",
    steps: [
      "Область I ограничена хордой CB и дугой CB.",
      "Эта область является сегментом.",
      "Она не ограничена двумя радиусами.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nОбласть II фиолетового цвета является ...",
    options: ["A. Сегментом", "B. Дугой", "C. Сектором", "D. Диаметром"],
    correctOption: 2,
    concept: "Сектор ограничен двумя радиусами и заключённой дугой.",
    steps: [
      "Область II ограничена OB, OD и дугой BD.",
      "Два радиуса и дуга образуют сектор.",
      "Область II — сектор BOD.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nКакой сектор самый большой?",
    options: [
      "A. Сектор BOD",
      "B. Сектор COB",
      "C. Сектор AOC",
      "D. Сектор COD",
    ],
    correctOption: 2,
    concept: "Больший центральный угол образует больший сектор.",
    steps: [
      "Сектор AOC — большая область.",
      "Его центральный угол больше углов остальных секторов.",
      "AOC — самый большой сектор.",
    ],
  },
  {
    category: "Элементы окружности",
    question: "Рассмотрите окружность с центром O.\n\nОтрезок OE является ...",
    options: ["A. Радиусом", "B. Диаметром", "C. Хордой", "D. Апофемой"],
    correctOption: 3,
    concept: "Апофема перпендикулярна хорде и соединяет её с центром.",
    steps: [
      "OE идёт из O перпендикулярно хорде AD.",
      "Перпендикуляр из центра к хорде называется апофемой.",
      "OE — апофема.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nКакая хорда самая длинная?",
    options: ["A. CB", "B. CD", "C. AD", "D. AB"],
    correctOption: 3,
    concept: "Самая длинная хорда окружности — это диаметр.",
    steps: [
      "AB соединяет A и B через O.",
      "AB является диаметром.",
      "Диаметр — самая длинная хорда.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nНазовите один центральный угол на рисунке.",
    options: ["A. ∠CAD", "B. ∠CBD", "C. ∠BOD", "D. ∠ADB"],
    correctOption: 2,
    concept: "Вершина центрального угла находится в центре.",
    steps: [
      "Вершина ∠BOD находится в точке O.",
      "Его стороны — радиусы OB и OD.",
      "Это центральный угол.",
    ],
  },
  {
    category: "Элементы окружности",
    question:
      "Рассмотрите окружность с центром O.\n\nНазовите один вписанный угол на рисунке.",
    options: ["A. ∠BOD", "B. ∠AOC", "C. ∠COB", "D. ∠CAD"],
    correctOption: 3,
    concept: "Вершина вписанного угла лежит на окружности.",
    steps: [
      "Вершина ∠CAD находится в точке A на окружности.",
      "Его стороны AC и AD являются хордами.",
      "Это вписанный угол.",
    ],
  },
]);

const easyId: Record<number, LingkaranQuestionTranslation> = {};

export const LINGKARAN_ELEMENT_QUESTIONS = {
  id: easyId,
  en: easyEn,
  "ms-MY": easyMsMY,
  ja: easyJa,
  "zh-CN": easyZhCN,
  ru: easyRu,
} satisfies Record<Language, Record<number, LingkaranQuestionTranslation>>;

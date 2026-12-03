import type { Language } from "@/contexts/LanguageContext";

const id = {
  schoolLabel: "Bank Soal Matematika SMP",
  titlePrefix: "Bank Soal",
  titleTopic: "Himpunan",
  subtitle:
    "100 soal terstruktur mencakup UN, ANBK, TKA, HOTS, Kontekstual, dan Literasi Matematika. Dilengkapi diagram Venn SVG interaktif dan pembahasan lengkap.",
  total: "Total Soal",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  hardHots: "Sulit / HOTS",
  pg: "Pilihan Ganda",
  mcma: "MCMA + B/S",
  mcmaLong: "PG Kompleks MCMA",
  trueFalseLong: "PG Kompleks B/S",
  filter: "Filter Soal",
  difficulty: "Tingkat Kesulitan:",
  all: "Semua",
  type: "Tipe Soal:",
  mcmaType: "MCMA",
  trueFalseType: "Benar/Salah",
  trueFalse: "Benar/Salah",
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

const en: Translation = {
  schoolLabel: "Junior High School Mathematics Question Bank",
  titlePrefix: "Question Bank",
  titleTopic: "Sets",
  subtitle:
    "100 structured questions covering UN, ANBK, TKA, HOTS, contextual problems, and mathematical literacy. Includes interactive Venn diagram SVGs and complete explanations.",
  total: "Total Questions",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  hardHots: "Hard / HOTS",
  pg: "Multiple Choice",
  mcma: "MCMA + T/F",
  mcmaLong: "Complex MC Question - MCMA",
  trueFalseLong: "Complex MC Question - T/F",
  filter: "Filter Questions",
  difficulty: "Difficulty Level:",
  all: "All",
  type: "Question Type:",
  mcmaType: "MCMA",
  trueFalseType: "True/False",
  trueFalse: "True/False",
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
    "Review the key concept and verify the answer against the set condition.",
  conclusion: "Conclusion",
  conclusionPrefix: "Therefore, the correct answer is",
  conclusionFallback: "see the answer key above",
  trueLabel: "True",
  falseLabel: "False",
};

const msMY: Translation = {
  schoolLabel: "Bank Soalan Matematik Sekolah Menengah",
  titlePrefix: "Bank Soalan",
  titleTopic: "Set",
  subtitle:
    "100 soalan tersusun meliputi UN, ANBK, TKA, HOTS, Kontekstual dan Literasi Matematik. Dilengkapi rajah Venn SVG interaktif dan pembahasan lengkap.",
  total: "Jumlah Soalan",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  hardHots: "Sukar / HOTS",
  pg: "Pilihan Berganda",
  mcma: "MCMA + B/S",
  mcmaLong: "PG Kompleks MCMA",
  trueFalseLong: "PG Kompleks B/S",
  filter: "Tapis Soalan",
  difficulty: "Tahap Kesukaran:",
  all: "Semua",
  type: "Jenis Soalan:",
  mcmaType: "MCMA",
  trueFalseType: "Benar/Salah",
  trueFalse: "Benar/Salah",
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
  genericTip:
    "Kuasa konsep utama dan sahkan jawapan dengan menggantikannya semula ke syarat soalan.",
  conclusion: "Kesimpulan",
  conclusionPrefix: "Jadi, jawapan yang betul ialah",
  conclusionFallback: "lihat kunci jawapan di atas",
  trueLabel: "Benar",
  falseLabel: "Salah",
};

const ja: Translation = {
  schoolLabel: "中学校数学問題バンク",
  titlePrefix: "問題バンク",
  titleTopic: "集合",
  subtitle:
    "UN、ANBK、TKA、HOTS、文章題、数学的リテラシーを網羅した構造化問題100問。インタラクティブなベン図SVGと詳しい解説付き。",
  total: "問題数",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  hardHots: "発展 / HOTS",
  pg: "選択問題",
  mcma: "MCMA + 正誤",
  mcmaLong: "複合選択問題 MCMA",
  trueFalseLong: "複合選択問題 正誤",
  filter: "問題を絞り込む",
  difficulty: "難易度:",
  all: "すべて",
  type: "問題形式:",
  mcmaType: "MCMA",
  trueFalseType: "正誤",
  trueFalse: "正誤",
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
    "重要な概念を確認し、集合の条件に当てはめて解答を検証してください。",
  conclusion: "結論",
  conclusionPrefix: "したがって、正しい答えは",
  conclusionFallback: "上の解答キーを参照",
  trueLabel: "正しい",
  falseLabel: "誤り",
};

const zhCN: Translation = {
  schoolLabel: "初中数学题库",
  titlePrefix: "题库",
  titleTopic: "集合",
  subtitle:
    "包含 UN、ANBK、TKA、HOTS、情境题和数学素养的结构化题目，共100题。配有交互式维恩图 SVG 和完整解析。",
  total: "题目总数",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  hardHots: "困难 / HOTS",
  pg: "选择题",
  mcma: "MCMA + 对错",
  mcmaLong: "复杂选择题 MCMA",
  trueFalseLong: "复杂选择题 对错",
  filter: "筛选题目",
  difficulty: "难度:",
  all: "全部",
  type: "题型:",
  mcmaType: "MCMA",
  trueFalseType: "对错",
  trueFalse: "对错",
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

const ru: Translation = {
  schoolLabel: "Банк задач по математике для средней школы",
  titlePrefix: "Банк задач",
  titleTopic: "Множества",
  subtitle:
    "100 структурированных задач по UN, ANBK, TKA, HOTS, практическому применению и математической грамотности. С интерактивными диаграммами Венна SVG и подробными решениями.",
  total: "Всего задач",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  hardHots: "Сложный / HOTS",
  pg: "Одиночный выбор",
  mcma: "MCMA + Верно/Неверно",
  mcmaLong: "Сложный выбор MCMA",
  trueFalseLong: "Сложный выбор Верно/Неверно",
  filter: "Фильтр задач",
  difficulty: "Уровень сложности:",
  all: "Все",
  type: "Тип задачи:",
  mcmaType: "MCMA",
  trueFalseType: "Верно/Неверно",
  trueFalse: "Верно/Неверно",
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

export const HIMPUNAN_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;

export type EasyQuestionTranslation = {
  category: string;
  question: string;
  options: string[];
  correctAnswer: string;
  genericConcept: string;
  genericSteps: string[];
  statements?: { text: string; isCorrect: boolean }[];
};

const easyEn: Record<number, EasyQuestionTranslation> = {
  1: {
    category: "Definition of Sets",
    question: "Which is an example of a set with a clear definition?",
    options: [
      "A. A group of beautiful people",
      "B. A group of natural numbers less than 5",
      "C. A group of thick books",
      "D. A group of tasty foods",
    ],
    correctAnswer: "B. A group of natural numbers less than 5",
    genericConcept: "A set is a clearly defined collection of objects.",
    genericSteps: [
      "Identify whether the description depends on personal judgment.",
      "Choose the description that produces a definite member list.",
    ],
  },
  2: {
    category: "Membership",
    question: "Given $A = \\{2, 4, 6, 8, 10\\}$. Which statement is TRUE?",
    options: [
      "A. $5 \\in A$",
      "B. $6 \\notin A$",
      "C. $8 \\in A$",
      "D. $10 \\notin A$",
    ],
    correctAnswer: "C. $8 \\in A$",
    genericConcept:
      "The symbols ∈ and ∉ indicate membership and non-membership.",
    genericSteps: [
      "Check every element of set A.",
      "Compare the given statement with A.",
    ],
  },
  3: {
    category: "Cardinality",
    question:
      "Given $B = \\{a, b, c, d, e\\}$. The number of elements in $B$, or $n(B)$, is ...",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctAnswer: "B. 5",
    genericConcept: "Cardinality is the number of distinct elements in a set.",
    genericSteps: ["Count the elements in B.", "State n(B) using that count."],
  },
  4: {
    category: "Empty Set",
    question: "Which of the following is the empty set?",
    options: [
      "A. $\\{0\\}$",
      "B. The set of prime numbers between 8 and 10",
      "C. $\\{\\emptyset\\}$",
      "D. The set of whole numbers less than 2",
    ],
    correctAnswer: "B. The set of prime numbers between 8 and 10",
    genericConcept: "An empty set has no elements.",
    genericSteps: [
      "Check whether at least one element satisfies the condition.",
      "If no element exists, the set is empty.",
    ],
  },
  5: {
    category: "Representing Sets",
    question: "The set $\\{1, 3, 5, 7, 9\\}$ in set-builder notation is ...",
    options: [
      "A. $\\{x \\mid x < 10, x \\in \\mathbb{N}\\}$",
      "B. Odd x with $1 \\leq x \\leq 9$",
      "C. Even x less than 10",
      "D. Prime x less than 10",
    ],
    correctAnswer: "B. Odd x with $1 \\leq x \\leq 9$",
    genericConcept:
      "Set-builder notation describes elements using a condition.",
    genericSteps: [
      "Test the condition against the listed elements.",
      "Choose the condition that gives exactly the listed set.",
    ],
  },
  6: {
    category: "Representing Sets",
    question:
      "The natural numbers greater than 2 and less than 8, written by listing their elements, are ...",
    options: [
      "A. $\\{2, 3, 4, 5, 6, 7, 8\\}$",
      "B. $\\{3, 4, 5, 6, 7\\}$",
      "C. $\\{2, 4, 6, 8\\}$",
      "D. $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$",
    ],
    correctAnswer: "B. $\\{3, 4, 5, 6, 7\\}$",
    genericConcept:
      "Listing notation contains every element that satisfies the condition.",
    genericSteps: [
      "Apply both bounds.",
      "List all natural numbers in the resulting interval.",
    ],
  },
  7: {
    category: "Universal Set",
    question:
      "Given $A = \\{2, 4, 6\\}$ and $S = \\{1, 2, 3, 4, 5, 6\\}$. The complement of $A$ in $S$ is ...",
    options: [
      "A. $\\{1, 3, 5\\}$",
      "B. $\\{2, 4, 6\\}$",
      "C. $\\{1, 2, 3\\}$",
      "D. $\\{4, 5, 6\\}$",
    ],
    correctAnswer: "A. $\\{1, 3, 5\\}$",
    genericConcept:
      "The complement of A contains the elements of S that are not in A.",
    genericSteps: [
      "List all elements of S.",
      "Remove every element that belongs to A.",
    ],
  },
  8: {
    category: "Intersection",
    question:
      "Given $P = \\{1, 2, 3, 4, 5\\}$ and $Q = \\{3, 4, 5, 6, 7\\}$. The intersection $P \\cap Q$ is ...",
    options: [
      "A. $\\{1, 2, 6, 7\\}$",
      "B. $\\{3, 4, 5\\}$",
      "C. $\\{1, 2, 3, 4, 5, 6, 7\\}$",
      "D. $\\{1, 2\\}$",
    ],
    correctAnswer: "B. $\\{3, 4, 5\\}$",
    genericConcept: "An intersection contains elements found in both sets.",
    genericSteps: [
      "Compare P and Q.",
      "Include only elements appearing in both.",
    ],
  },
  9: {
    category: "Union",
    question:
      "Given $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$. The union $A \\cup B$ is ...",
    options: [
      "A. $\\{3\\}$",
      "B. $\\{1, 2, 4, 5\\}$",
      "C. $\\{1, 2, 3, 4, 5\\}$",
      "D. $\\{1, 2, 3, 3, 4, 5\\}$",
    ],
    correctAnswer: "C. $\\{1, 2, 3, 4, 5\\}$",
    genericConcept:
      "A union contains all elements from both sets without duplication.",
    genericSteps: [
      "Combine the elements of A and B.",
      "Write shared elements only once.",
    ],
  },
  10: {
    category: "Subsets",
    question: "Which is a subset of $\\{1, 2, 3, 4\\}$?",
    options: [
      "A. $\\{1, 2, 5\\}$",
      "B. $\\{0, 1, 2\\}$",
      "C. $\\{2, 3, 4\\}$",
      "D. $\\{1, 2, 3, 4, 5\\}$",
    ],
    correctAnswer: "C. $\\{2, 3, 4\\}$",
    genericConcept:
      "Every element of a subset must belong to the containing set.",
    genericSteps: [
      "Check each candidate element.",
      "Reject the candidate if it contains an element outside the set.",
    ],
  },
  11: {
    category: "Number of Subsets",
    question: "The set $A = \\{p, q, r\\}$ has how many subsets?",
    options: ["A. 3", "B. 6", "C. 8", "D. 9"],
    correctAnswer: "C. 8",
    genericConcept: "A set with n elements has $2^n$ subsets.",
    genericSteps: ["Determine n(A).", "Apply the formula $2^{n(A)}$."],
  },
  12: {
    category: "Cardinality",
    question: "Let A be the set of positive factors of 12. Find $n(A)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctAnswer: "C. 6",
    genericConcept: "The factors of 12 divide 12 exactly.",
    genericSteps: [
      "List all positive factors of 12.",
      "Count the listed factors.",
    ],
  },
  13: {
    category: "Equal Sets",
    question:
      "For $A = \\{1, 2, 3\\}$ and $B = \\{3, 1, 2\\}$, what is the relationship between A and B?",
    options: ["A. A ⊂ B", "B. A ≠ B", "C. A = B", "D. B ⊂ A"],
    correctAnswer: "C. A = B",
    genericConcept:
      "Two sets are equal when they contain exactly the same elements.",
    genericSteps: ["Compare the members of A and B.", "Ignore element order."],
  },
  14: {
    category: "Intersection",
    question:
      "Given $A = \\{a, b, c\\}$ and $B = \\{d, e, f\\}$. The intersection $A \\cap B$ is ...",
    options: [
      "A. $\\{a, b, c, d, e, f\\}$",
      "B. $\\{a, b, c\\}$",
      "C. $\\emptyset$",
      "D. $\\{d, e, f\\}$",
    ],
    correctAnswer: "C. $\\emptyset$",
    genericConcept:
      "If two sets have no common element, their intersection is empty.",
    genericSteps: [
      "Compare all elements of A and B.",
      "The absence of a common element gives $\\emptyset$.",
    ],
  },
  15: {
    category: "Union",
    question:
      "If $n(A) = 5$, $n(B) = 4$, and $n(A \\cap B) = 2$, then $n(A \\cup B)$ is ...",
    options: ["A. 5", "B. 7", "C. 9", "D. 11"],
    correctAnswer: "B. 7",
    genericConcept:
      "Use inclusion-exclusion: $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.",
    genericSteps: [
      "Substitute the given values.",
      "Subtract the intersection once to avoid double counting.",
    ],
  },
  16: {
    category: "Set Difference",
    question:
      "Given $A = \\{1, 2, 3, 4, 5\\}$ and $B = \\{3, 4, 5, 6, 7\\}$. The difference $A - B$ is ...",
    options: [
      "A. $\\{1, 2\\}$",
      "B. $\\{6, 7\\}$",
      "C. $\\{3, 4, 5\\}$",
      "D. $\\{1, 2, 6, 7\\}$",
    ],
    correctAnswer: "A. $\\{1, 2\\}$",
    genericConcept: "A − B contains elements that are in A but not in B.",
    genericSteps: ["List A.", "Remove elements also found in B."],
  },
  17: {
    category: "Subsets",
    question: "The empty set $\\emptyset$ is a subset of ...",
    options: [
      "A. No set",
      "B. Itself only",
      "C. Every set",
      "D. Only other empty sets",
    ],
    correctAnswer: "C. Every set",
    genericConcept: "The empty set is a subset of every set.",
    genericSteps: [
      "The empty set contains no conflicting element.",
      "Apply $\\emptyset\\subseteq A$ for any set A.",
    ],
  },
  18: {
    category: "Venn Diagrams",
    question:
      "In a Venn diagram of overlapping sets A and B, the shaded region for $A \\cap B$ is ...",
    options: [
      "A. The whole circle A",
      "B. The whole circle B",
      "C. The overlapping region of A and B",
      "D. The region outside both circles",
    ],
    correctAnswer: "C. The overlapping region of A and B",
    genericConcept:
      "The intersection is represented by the overlapping region.",
    genericSteps: [
      "Identify elements belonging to both circles.",
      "Select the overlap area.",
    ],
  },
  19: {
    category: "Cardinality",
    question:
      "Let $C = \\{a, e, i, o, u\\}$ be the set of English vowels. Find $n(C)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctAnswer: "B. 5",
    genericConcept: "The vowel set in the English alphabet has five elements.",
    genericSteps: ["List the vowels.", "Count the listed vowels."],
  },
  20: {
    category: "Universal Set",
    question: "Which universal set is suitable for $\\{2, 3, 5, 7\\}$?",
    options: [
      "A. The set of even numbers",
      "B. The set of prime numbers",
      "C. The set of negative integers",
      "D. The set of fractions",
    ],
    correctAnswer: "B. The set of prime numbers",
    genericConcept:
      "A universal set must contain every element under discussion.",
    genericSteps: [
      "Check the nature of all given elements.",
      "Choose a containing set.",
    ],
  },
  21: {
    category: "Number of Subsets",
    question: "If $n(A) = 4$, the number of subsets of A is ...",
    options: ["A. 8", "B. 12", "C. 16", "D. 24"],
    correctAnswer: "C. 16",
    genericConcept: "The number of subsets is $2^n$.",
    genericSteps: ["Substitute n(A) = 4.", "Calculate $2^4$."],
  },
  22: {
    category: "Complement",
    question:
      "Given $S = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$ and $A = \\{1, 3, 5, 7\\}$. Find $A^c$.",
    options: [
      "A. $\\{2, 4, 6, 8\\}$",
      "B. $\\{1, 3, 5, 7\\}$",
      "C. $\\{1, 2, 3, 4\\}$",
      "D. $\\{5, 6, 7, 8\\}$",
    ],
    correctAnswer: "A. $\\{2, 4, 6, 8\\}$",
    genericConcept: "A complement contains elements in S but outside A.",
    genericSteps: ["List S.", "Remove elements found in A."],
  },
  23: {
    category: "Intersection and Union",
    question:
      "If $A = \\{1,2,3\\}$ and $B = \\{1,2,3\\}$, then $A \\cap B$ is ...",
    options: [
      "A. $\\emptyset$",
      "B. $\\{1\\}$",
      "C. $\\{1, 2, 3\\}$",
      "D. $\\{1, 2, 3, 1, 2, 3\\}$",
    ],
    correctAnswer: "C. $\\{1, 2, 3\\}$",
    genericConcept: "The intersection of equal sets is the set itself.",
    genericSteps: ["Compare A and B.", "Include all common elements."],
  },
  24: {
    category: "Subsets",
    question: "How many proper subsets does $\\{x, y\\}$ have?",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctAnswer: "B. 3",
    genericConcept: "A proper subset excludes the set itself.",
    genericSteps: ["Count all subsets.", "Subtract one for the original set."],
  },
  25: {
    category: "Set Operations",
    question:
      "Given $A = \\{1,2,3,4\\}$ and $B = \\{3,4,5,6\\}$, find $n(A \\cup B)$.",
    options: ["A. 4", "B. 6", "C. 8", "D. 10"],
    correctAnswer: "B. 6",
    genericConcept: "Use $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.",
    genericSteps: ["Find $n(A)$ and $n(B).", "Subtract $n(A\\cap B)."],
  },
  26: {
    category: "Venn Diagrams",
    question:
      "In a Venn diagram, the region outside every circle but inside the rectangle represents ...",
    options: [
      "A. Intersection of all sets",
      "B. Union of all sets",
      "C. Complement of the union",
      "D. Set difference",
    ],
    correctAnswer: "C. Complement of the union",
    genericConcept:
      "This region contains elements in S that belong to no circle.",
    genericSteps: [
      "Identify the union of the circles.",
      "Take the complement in S.",
    ],
  },
  27: {
    category: "Membership",
    question: "For $A = \\{2, 4, 6, 8, 10\\}$, which statement is correct?",
    options: [
      "A. $7 \\in A$",
      "B. $n(A) = 4$",
      "C. $6 \\in A$",
      "D. $A$ is a set of prime numbers",
    ],
    correctAnswer: "C. $6 \\in A$",
    genericConcept: "Check membership and cardinality carefully.",
    genericSteps: [
      "Compare each statement with A.",
      "Choose the statement that matches all properties.",
    ],
  },
  28: {
    category: "Set Difference",
    question:
      "If $A = \\{a,b,c,d\\}$ and $B = \\{c,d,e,f\\}$, then $B - A$ is ...",
    options: [
      "A. $\\{a,b\\}$",
      "B. $\\{c,d\\}$",
      "C. $\\{e,f\\}$",
      "D. $\\{a,b,e,f\\}$",
    ],
    correctAnswer: "C. $\\{e,f\\}$",
    genericConcept: "B − A contains elements in B but not in A.",
    genericSteps: ["List B.", "Remove elements found in A."],
  },
  29: {
    category: "Finite and Infinite Sets",
    question: "Which is an infinite set?",
    options: [
      "A. The set of alphabet letters",
      "B. The set of positive integers",
      "C. The set of days in a week",
      "D. The set of months in a year",
    ],
    correctAnswer: "B. The set of positive integers",
    genericConcept: "An infinite set has no final countable element.",
    genericSteps: [
      "Check whether the list has an end.",
      "The positive integers continue indefinitely.",
    ],
  },
  30: {
    category: "Union",
    question: "If $A \\cup B = A$, what is the relationship between A and B?",
    options: ["A. A = B", "B. B ⊆ A", "C. A ⊆ B", "D. A and B are disjoint"],
    correctAnswer: "B. B ⊆ A",
    genericConcept: "If $A\\cup B=A$, every element of B is already in A.",
    genericSteps: [
      "Interpret the union equation.",
      "Conclude $B\\subseteq A$.",
    ],
  },
  31: {
    category: "Intersection",
    question:
      "Let $A$ be primes less than 10 and $B$ be odd numbers less than 10. Then $A \\cap B$ is ...",
    options: [
      "A. $\\{3, 5, 7\\}$",
      "B. $\\{2, 3, 5, 7\\}$",
      "C. $\\{1, 3, 5, 7, 9\\}$",
      "D. $\\{2\\}$",
    ],
    correctAnswer: "A. $\\{3, 5, 7\\}$",
    genericConcept: "Find elements that belong to both sets.",
    genericSteps: ["List A.", "List B.", "Identify their common elements."],
  },
  32: {
    category: "Complement",
    question: "If $n(S) = 20$ and $n(A) = 12$, then $n(A^c)$ is ...",
    options: ["A. 6", "B. 7", "C. 8", "D. 32"],
    correctAnswer: "C. 8",
    genericConcept: "The complement count is $n(S)-n(A)$.",
    genericSteps: ["Subtract n(A) from n(S).", "State n(Aᶜ)."],
  },
  33: {
    category: "Equivalent Sets",
    question: "Two sets are equivalent if ...",
    options: [
      "A. Their elements are exactly the same",
      "B. They have the same number of elements",
      "C. Both are empty",
      "D. One is a subset of the other",
    ],
    correctAnswer: "B. They have the same number of elements",
    genericConcept: "Equivalent sets have the same cardinality.",
    genericSteps: ["Count the elements in each set.", "Compare the counts."],
  },
  34: {
    category: "Set Operations",
    question: "Which statement about set operations is FALSE?",
    options: [
      "A. $A \\cup A = A$",
      "B. $A \\cap A = A$",
      "C. $A \\cup \\emptyset = \\emptyset$",
      "D. $A \\cap \\emptyset = \\emptyset$",
    ],
    correctAnswer: "C. $A \\cup \\emptyset = \\emptyset$",
    genericConcept: "Use the identity properties of set operations.",
    genericSteps: [
      "Check union and intersection with A.",
      "The union with $\\emptyset$ returns A.",
    ],
  },
  35: {
    category: "Venn Diagrams",
    question:
      "Given $A = \\{1,2,3,4\\}$, $B = \\{3,4,5,6\\}$, and $S = \\{1,2,3,4,5,6,7\\}$, the elements outside both A and B are ...",
    options: [
      "A. $\\{3,4\\}$",
      "B. $\\{1,2\\}$",
      "C. $\\{7\\}$",
      "D. $\\{5,6\\}$",
    ],
    correctAnswer: "C. $\\{7\\}$",
    genericConcept: "The region outside both sets is $S-(A\\cup B)$.",
    genericSteps: ["Find $A\\cup B$.", "Remove that union from S."],
  },
};

type EasyQuestionRow = {
  category: string;
  question: string;
  options: [string, string, string, string];
  correctOption: number;
};

const createEasyQuestionSet = (
  rows: EasyQuestionRow[],
  genericConcept: string,
  genericSteps: [string, string],
): Record<number, EasyQuestionTranslation> =>
  rows.reduce<Record<number, EasyQuestionTranslation>>(
    (questions, row, index) => {
      questions[index + 1] = {
        category: row.category,
        question: row.question,
        options: row.options,
        correctAnswer: row.options[row.correctOption],
        genericConcept,
        genericSteps,
      };
      return questions;
    },
    {},
  );

const easyMsMY = createEasyQuestionSet(
  [
    {
      category: "Takrif Set",
      question: "Yang manakah contoh set yang ditakrifkan dengan jelas?",
      options: [
        "A. Kumpulan orang yang cantik",
        "B. Kumpulan nombor asli kurang daripada 5",
        "C. Kumpulan buku yang tebal",
        "D. Kumpulan makanan yang sedap",
      ],
      correctOption: 1,
    },
    {
      category: "Keahlian",
      question:
        "Diberi $A = \\{2, 4, 6, 8, 10\\}$. Pernyataan yang manakah BENAR?",
      options: [
        "A. $5 \\in A$",
        "B. $6 \\notin A$",
        "C. $8 \\in A$",
        "D. $10 \\notin A$",
      ],
      correctOption: 2,
    },
    {
      category: "Kardinaliti",
      question:
        "Diberi $B = \\{a, b, c, d, e\\}$. Bilangan unsur dalam $B$, iaitu $n(B)$, ialah ...",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "Set Kosong",
      question: "Yang manakah merupakan set kosong?",
      options: [
        "A. $\\{0\\}$",
        "B. Set nombor perdana antara 8 dengan 10",
        "C. $\\{\\emptyset\\}$",
        "D. Set nombor bulat bukan negatif kurang daripada 2",
      ],
      correctOption: 1,
    },
    {
      category: "Mewakilkan Set",
      question: "Notasi pembina set bagi $\\{1, 3, 5, 7, 9\\}$ ialah ...",
      options: [
        "A. Set nombor asli kurang daripada 10",
        "B. Set nombor ganjil dengan $1 \\leq x \\leq 9$",
        "C. Set nombor genap kurang daripada 10",
        "D. Set nombor perdana kurang daripada 10",
      ],
      correctOption: 1,
    },
    {
      category: "Mewakilkan Set",
      question:
        "Nombor asli yang lebih daripada 2 dan kurang daripada 8, disenaraikan satu demi satu, ialah ...",
      options: [
        "A. $\\{2, 3, 4, 5, 6, 7, 8\\}$",
        "B. $\\{3, 4, 5, 6, 7\\}$",
        "C. $\\{2, 4, 6, 8\\}$",
        "D. $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "Set Semesta",
      question:
        "Diberi $A = \\{2, 4, 6\\}$ dan $S = \\{1, 2, 3, 4, 5, 6\\}$. Pelengkap $A$ dalam $S$ ialah ...",
      options: [
        "A. $\\{1, 3, 5\\}$",
        "B. $\\{2, 4, 6\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{4, 5, 6\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Persilangan",
      question:
        "Diberi $P = \\{1, 2, 3, 4, 5\\}$ dan $Q = \\{3, 4, 5, 6, 7\\}$. Persilangan $P \\cap Q$ ialah ...",
      options: [
        "A. $\\{1, 2, 6, 7\\}$",
        "B. $\\{3, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5, 6, 7\\}$",
        "D. $\\{1, 2\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "Kesatuan",
      question:
        "Diberi $A = \\{1, 2, 3\\}$ dan $B = \\{3, 4, 5\\}$. Kesatuan $A \\cup B$ ialah ...",
      options: [
        "A. $\\{3\\}$",
        "B. $\\{1, 2, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5\\}$",
        "D. $\\{1, 2, 3, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Subset",
      question: "Yang manakah subset bagi $\\{1, 2, 3, 4\\}$?",
      options: [
        "A. $\\{1, 2, 5\\}$",
        "B. $\\{0, 1, 2\\}$",
        "C. $\\{2, 3, 4\\}$",
        "D. $\\{1, 2, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Bilangan Subset",
      question: "Set $A = \\{p, q, r\\}$ mempunyai berapa banyak subset?",
      options: ["A. 3", "B. 6", "C. 8", "D. 9"],
      correctOption: 2,
    },
    {
      category: "Kardinaliti",
      question:
        "Faktor positif bagi 12 ialah $\\{1, 2, 3, 4, 6, 12\\}$. Nilai $n(A)$ ialah ...",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 2,
    },
    {
      category: "Set Sama",
      question:
        "Bagi $A = \\{1, 2, 3\\}$ dan $B = \\{3, 1, 2\\}$, apakah hubungan antara A dengan B?",
      options: [
        "A. $A \\subset B$",
        "B. $A \\neq B$",
        "C. $A = B$",
        "D. $B \\subset A$",
      ],
      correctOption: 2,
    },
    {
      category: "Persilangan",
      question:
        "Diberi $A = \\{a, b, c\\}$ dan $B = \\{d, e, f\\}$. Persilangan $A \\cap B$ ialah ...",
      options: [
        "A. $\\{a, b, c, d, e, f\\}$",
        "B. $\\{a, b, c\\}$",
        "C. $\\emptyset$",
        "D. $\\{d, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Kesatuan",
      question:
        "Jika $n(A) = 5$, $n(B) = 4$, dan $n(A \\cap B) = 2$, maka $n(A \\cup B)$ ialah ...",
      options: ["A. 5", "B. 7", "C. 9", "D. 11"],
      correctOption: 1,
    },
    {
      category: "Beza Set",
      question:
        "Diberi $A = \\{1, 2, 3, 4, 5\\}$ dan $B = \\{3, 4, 5, 6, 7\\}$. Beza $A - B$ ialah ...",
      options: [
        "A. $\\{1, 2\\}$",
        "B. $\\{6, 7\\}$",
        "C. $\\{3, 4, 5\\}$",
        "D. $\\{1, 2, 6, 7\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Subset",
      question: "Set kosong $\\emptyset$ ialah subset bagi ...",
      options: [
        "A. Tiada set",
        "B. Set itu sendiri sahaja",
        "C. Semua set",
        "D. Set kosong yang lain sahaja",
      ],
      correctOption: 2,
    },
    {
      category: "Rajah Venn",
      question:
        "Dalam rajah Venn bagi set A dan B yang bertindih, kawasan berlorek bagi $A \\cap B$ ialah ...",
      options: [
        "A. Seluruh bulatan A",
        "B. Seluruh bulatan B",
        "C. Kawasan tindihan antara A dengan B",
        "D. Kawasan di luar kedua-dua bulatan",
      ],
      correctOption: 2,
    },
    {
      category: "Kardinaliti",
      question:
        "Biarkan C ialah set huruf vokal bahasa Inggeris, iaitu $\\{a, e, i, o, u\\}$. Nilai $n(C)$ ialah ...",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "Set Semesta",
      question: "Set semesta yang sesuai bagi $\\{2, 3, 5, 7\\}$ ialah ...",
      options: [
        "A. Set nombor genap",
        "B. Set nombor perdana",
        "C. Set integer negatif",
        "D. Set nombor pecahan",
      ],
      correctOption: 1,
    },
    {
      category: "Bilangan Subset",
      question: "Jika $n(A) = 4$, bilangan subset bagi A ialah ...",
      options: ["A. 8", "B. 12", "C. 16", "D. 24"],
      correctOption: 2,
    },
    {
      category: "Pelengkap",
      question:
        "Diberi $S = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$ dan $A = \\{1, 3, 5, 7\\}$. Pelengkap $A^c$ ialah ...",
      options: [
        "A. $\\{2, 4, 6, 8\\}$",
        "B. $\\{1, 3, 5, 7\\}$",
        "C. $\\{1, 2, 3, 4\\}$",
        "D. $\\{5, 6, 7, 8\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Persilangan dan Kesatuan",
      question:
        "Jika $A = \\{1, 2, 3\\}$ dan $B = \\{1, 2, 3\\}$, maka $A \\cap B$ ialah ...",
      options: [
        "A. $\\emptyset$",
        "B. $\\{1\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{1, 2, 3, 1, 2, 3\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Subset",
      question: "Berapakah bilangan subset wajar bagi $\\{x, y\\}$?",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
      correctOption: 1,
    },
    {
      category: "Operasi Set",
      question:
        "Diberi $A = \\{1, 2, 3, 4\\}$ dan $B = \\{3, 4, 5, 6\\}$. Nilai $n(A \\cup B)$ ialah ...",
      options: ["A. 4", "B. 6", "C. 8", "D. 10"],
      correctOption: 1,
    },
    {
      category: "Rajah Venn",
      question:
        "Dalam rajah Venn, kawasan di luar semua bulatan tetapi di dalam segi empat tepat mewakili ...",
      options: [
        "A. Persilangan semua set",
        "B. Kesatuan semua set",
        "C. Pelengkap kesatuan",
        "D. Beza set",
      ],
      correctOption: 2,
    },
    {
      category: "Keahlian",
      question:
        "Bagi $A = \\{2, 4, 6, 8, 10\\}$, pernyataan yang manakah benar?",
      options: [
        "A. $7 \\in A$",
        "B. $n(A) = 4$",
        "C. $6 \\in A$",
        "D. A ialah set nombor perdana",
      ],
      correctOption: 2,
    },
    {
      category: "Beza Set",
      question:
        "Jika $A = \\{a, b, c, d\\}$ dan $B = \\{c, d, e, f\\}$, maka $B - A$ ialah ...",
      options: [
        "A. $\\{a, b\\}$",
        "B. $\\{c, d\\}$",
        "C. $\\{e, f\\}$",
        "D. $\\{a, b, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Set Terhingga dan Tak Terhingga",
      question: "Yang manakah set tak terhingga?",
      options: [
        "A. Set huruf abjad",
        "B. Set integer positif",
        "C. Set hari dalam seminggu",
        "D. Set bulan dalam setahun",
      ],
      correctOption: 1,
    },
    {
      category: "Kesatuan",
      question: "Jika $A \\cup B = A$, apakah hubungan antara A dengan B?",
      options: [
        "A. $A = B$",
        "B. $B \\subseteq A$",
        "C. $A \\subseteq B$",
        "D. A dan B saling asing",
      ],
      correctOption: 1,
    },
    {
      category: "Persilangan",
      question:
        "A ialah set nombor perdana kurang daripada 10 dan B ialah set nombor ganjil kurang daripada 10. Maka $A \\cap B$ ialah ...",
      options: [
        "A. $\\{3, 5, 7\\}$",
        "B. $\\{2, 3, 5, 7\\}$",
        "C. $\\{1, 3, 5, 7, 9\\}$",
        "D. $\\{2\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Pelengkap",
      question: "Jika $n(S) = 20$ dan $n(A) = 12$, maka $n(A^c)$ ialah ...",
      options: ["A. 6", "B. 7", "C. 8", "D. 32"],
      correctOption: 2,
    },
    {
      category: "Set Setara",
      question: "Dua set dikatakan setara jika ...",
      options: [
        "A. Unsurnya sama sepenuhnya",
        "B. Bilangan unsurnya sama",
        "C. Kedua-duanya set kosong",
        "D. Salah satu subset bagi yang lain",
      ],
      correctOption: 1,
    },
    {
      category: "Operasi Set",
      question: "Pernyataan manakah yang SALAH tentang operasi set?",
      options: [
        "A. $A \\cup A = A$",
        "B. $A \\cap A = A$",
        "C. $A \\cup \\emptyset = \\emptyset$",
        "D. $A \\cap \\emptyset = \\emptyset$",
      ],
      correctOption: 2,
    },
    {
      category: "Rajah Venn",
      question:
        "Diberi $A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5, 6\\}$, dan $S = \\{1, 2, 3, 4, 5, 6, 7\\}$. Unsur di luar A dan B ialah ...",
      options: [
        "A. $\\{3, 4\\}$",
        "B. $\\{1, 2\\}$",
        "C. $\\{7\\}$",
        "D. $\\{5, 6\\}$",
      ],
      correctOption: 2,
    },
  ],
  "Gunakan takrif atau operasi set yang dinyatakan dalam soalan.",
  [
    "Kenal pasti unsur set atau syarat yang diberikan.",
    "Gunakan peraturan yang berkaitan dan pilih jawapan yang sepadan.",
  ],
);

const easyJa = createEasyQuestionSet(
  [
    {
      category: "集合の定義",
      question: "明確に定義された集合の例はどれですか？",
      options: [
        "A. 美しい人々の集まり",
        "B. 5未満の自然数の集まり",
        "C. 厚い本の集まり",
        "D. おいしい食べ物の集まり",
      ],
      correctOption: 1,
    },
    {
      category: "要素",
      question: "$A = \\{2, 4, 6, 8, 10\\}$ とします。正しい記述はどれですか？",
      options: [
        "A. $5 \\in A$",
        "B. $6 \\notin A$",
        "C. $8 \\in A$",
        "D. $10 \\notin A$",
      ],
      correctOption: 2,
    },
    {
      category: "要素数",
      question:
        "$B = \\{a, b, c, d, e\\}$ の要素数、つまり $n(B)$ はいくつですか？",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "空集合",
      question: "空集合はどれですか？",
      options: [
        "A. $\\{0\\}$",
        "B. 8と10の間にある素数の集合",
        "C. $\\{\\emptyset\\}$",
        "D. 2未満の0以上の整数の集合",
      ],
      correctOption: 1,
    },
    {
      category: "集合の表し方",
      question: "$\\{1, 3, 5, 7, 9\\}$ を条件で表したものはどれですか？",
      options: [
        "A. 10未満の自然数の集合",
        "B. $1 \\leq x \\leq 9$ を満たす奇数の集合",
        "C. 10未満の偶数の集合",
        "D. 10未満の素数の集合",
      ],
      correctOption: 1,
    },
    {
      category: "集合の表し方",
      question: "2より大きく8より小さい自然数を列挙すると ...",
      options: [
        "A. $\\{2, 3, 4, 5, 6, 7, 8\\}$",
        "B. $\\{3, 4, 5, 6, 7\\}$",
        "C. $\\{2, 4, 6, 8\\}$",
        "D. $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "全体集合",
      question:
        "$A = \\{2, 4, 6\\}$、$S = \\{1, 2, 3, 4, 5, 6\\}$ とします。SにおけるAの補集合は ...",
      options: [
        "A. $\\{1, 3, 5\\}$",
        "B. $\\{2, 4, 6\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{4, 5, 6\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "共通部分",
      question:
        "$P = \\{1, 2, 3, 4, 5\\}$、$Q = \\{3, 4, 5, 6, 7\\}$ とします。共通部分 $P \\cap Q$ は ...",
      options: [
        "A. $\\{1, 2, 6, 7\\}$",
        "B. $\\{3, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5, 6, 7\\}$",
        "D. $\\{1, 2\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "和集合",
      question:
        "$A = \\{1, 2, 3\\}$、$B = \\{3, 4, 5\\}$ とします。和集合 $A \\cup B$ は ...",
      options: [
        "A. $\\{3\\}$",
        "B. $\\{1, 2, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5\\}$",
        "D. $\\{1, 2, 3, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "部分集合",
      question: "$\\{1, 2, 3, 4\\}$ の部分集合はどれですか？",
      options: [
        "A. $\\{1, 2, 5\\}$",
        "B. $\\{0, 1, 2\\}$",
        "C. $\\{2, 3, 4\\}$",
        "D. $\\{1, 2, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "部分集合の個数",
      question: "$A = \\{p, q, r\\}$ の部分集合はいくつありますか？",
      options: ["A. 3", "B. 6", "C. 8", "D. 9"],
      correctOption: 2,
    },
    {
      category: "要素数",
      question:
        "12の正の約数は $\\{1, 2, 3, 4, 6, 12\\}$ です。$n(A)$ はいくつですか？",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 2,
    },
    {
      category: "等しい集合",
      question:
        "$A = \\{1, 2, 3\\}$、$B = \\{3, 1, 2\\}$ とします。AとBの関係はどれですか？",
      options: [
        "A. $A \\subset B$",
        "B. $A \\neq B$",
        "C. $A = B$",
        "D. $B \\subset A$",
      ],
      correctOption: 2,
    },
    {
      category: "共通部分",
      question:
        "$A = \\{a, b, c\\}$、$B = \\{d, e, f\\}$ とします。共通部分 $A \\cap B$ は ...",
      options: [
        "A. $\\{a, b, c, d, e, f\\}$",
        "B. $\\{a, b, c\\}$",
        "C. $\\emptyset$",
        "D. $\\{d, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "和集合",
      question:
        "$n(A) = 5$、$n(B) = 4$、$n(A \\cap B) = 2$ のとき、$n(A \\cup B)$ は ...",
      options: ["A. 5", "B. 7", "C. 9", "D. 11"],
      correctOption: 1,
    },
    {
      category: "集合の差",
      question:
        "$A = \\{1, 2, 3, 4, 5\\}$、$B = \\{3, 4, 5, 6, 7\\}$ とします。差集合 $A - B$ は ...",
      options: [
        "A. $\\{1, 2\\}$",
        "B. $\\{6, 7\\}$",
        "C. $\\{3, 4, 5\\}$",
        "D. $\\{1, 2, 6, 7\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "部分集合",
      question: "空集合 $\\emptyset$ はどの集合の部分集合ですか？",
      options: [
        "A. どの集合でもない",
        "B. 空集合自身だけ",
        "C. すべての集合",
        "D. 他の空集合だけ",
      ],
      correctOption: 2,
    },
    {
      category: "ベン図",
      question:
        "重なり合う集合AとBのベン図で、$A \\cap B$ の部分はどこですか？",
      options: [
        "A. 円A全体",
        "B. 円B全体",
        "C. AとBが重なる部分",
        "D. 両方の円の外側",
      ],
      correctOption: 2,
    },
    {
      category: "要素数",
      question:
        "Cを英語の母音の集合 $\\{a, e, i, o, u\\}$ とします。$n(C)$ はいくつですか？",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "全体集合",
      question: "$\\{2, 3, 5, 7\\}$ に適した全体集合はどれですか？",
      options: [
        "A. 偶数の集合",
        "B. 素数の集合",
        "C. 負の整数の集合",
        "D. 分数の集合",
      ],
      correctOption: 1,
    },
    {
      category: "部分集合の個数",
      question: "$n(A) = 4$ のとき、Aの部分集合の個数は ...",
      options: ["A. 8", "B. 12", "C. 16", "D. 24"],
      correctOption: 2,
    },
    {
      category: "補集合",
      question:
        "$S = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$、$A = \\{1, 3, 5, 7\\}$ とします。補集合 $A^c$ は ...",
      options: [
        "A. $\\{2, 4, 6, 8\\}$",
        "B. $\\{1, 3, 5, 7\\}$",
        "C. $\\{1, 2, 3, 4\\}$",
        "D. $\\{5, 6, 7, 8\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "共通部分と和集合",
      question:
        "$A = \\{1, 2, 3\\}$、$B = \\{1, 2, 3\\}$ のとき、$A \\cap B$ は ...",
      options: [
        "A. $\\emptyset$",
        "B. $\\{1\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{1, 2, 3, 1, 2, 3\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "部分集合",
      question: "$\\{x, y\\}$ の真部分集合はいくつありますか？",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
      correctOption: 1,
    },
    {
      category: "集合の演算",
      question:
        "$A = \\{1, 2, 3, 4\\}$、$B = \\{3, 4, 5, 6\\}$ とします。$n(A \\cup B)$ は ...",
      options: ["A. 4", "B. 6", "C. 8", "D. 10"],
      correctOption: 1,
    },
    {
      category: "ベン図",
      question:
        "ベン図で、すべての円の外側かつ長方形の内側の部分は何を表しますか？",
      options: [
        "A. すべての集合の共通部分",
        "B. すべての集合の和集合",
        "C. 和集合の補集合",
        "D. 集合の差",
      ],
      correctOption: 2,
    },
    {
      category: "要素",
      question: "$A = \\{2, 4, 6, 8, 10\\}$ について、正しい記述はどれですか？",
      options: [
        "A. $7 \\in A$",
        "B. $n(A) = 4$",
        "C. $6 \\in A$",
        "D. Aは素数の集合である",
      ],
      correctOption: 2,
    },
    {
      category: "集合の差",
      question:
        "$A = \\{a, b, c, d\\}$、$B = \\{c, d, e, f\\}$ のとき、$B - A$ は ...",
      options: [
        "A. $\\{a, b\\}$",
        "B. $\\{c, d\\}$",
        "C. $\\{e, f\\}$",
        "D. $\\{a, b, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "有限集合と無限集合",
      question: "無限集合はどれですか？",
      options: [
        "A. アルファベットの文字の集合",
        "B. 正の整数の集合",
        "C. 1週間の日の集合",
        "D. 1年の月の集合",
      ],
      correctOption: 1,
    },
    {
      category: "和集合",
      question: "$A \\cup B = A$ のとき、AとBの関係はどれですか？",
      options: [
        "A. $A = B$",
        "B. $B \\subseteq A$",
        "C. $A \\subseteq B$",
        "D. AとBは互いに素",
      ],
      correctOption: 1,
    },
    {
      category: "共通部分",
      question:
        "Aを10未満の素数の集合、Bを10未満の奇数の集合とします。$A \\cap B$ は ...",
      options: [
        "A. $\\{3, 5, 7\\}$",
        "B. $\\{2, 3, 5, 7\\}$",
        "C. $\\{1, 3, 5, 7, 9\\}$",
        "D. $\\{2\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "補集合",
      question: "$n(S) = 20$、$n(A) = 12$ のとき、$n(A^c)$ は ...",
      options: ["A. 6", "B. 7", "C. 8", "D. 32"],
      correctOption: 2,
    },
    {
      category: "同値な集合",
      question: "2つの集合が同値であるとは、どのような場合ですか？",
      options: [
        "A. 要素が完全に同じ",
        "B. 要素の個数が同じ",
        "C. どちらも空集合",
        "D. 一方が他方の部分集合",
      ],
      correctOption: 1,
    },
    {
      category: "集合の演算",
      question: "集合の演算について、誤っている記述はどれですか？",
      options: [
        "A. $A \\cup A = A$",
        "B. $A \\cap A = A$",
        "C. $A \\cup \\emptyset = \\emptyset$",
        "D. $A \\cap \\emptyset = \\emptyset$",
      ],
      correctOption: 2,
    },
    {
      category: "ベン図",
      question:
        "$A = \\{1, 2, 3, 4\\}$、$B = \\{3, 4, 5, 6\\}$、$S = \\{1, 2, 3, 4, 5, 6, 7\\}$ とします。AとBの外側にある要素は ...",
      options: [
        "A. $\\{3, 4\\}$",
        "B. $\\{1, 2\\}$",
        "C. $\\{7\\}$",
        "D. $\\{5, 6\\}$",
      ],
      correctOption: 2,
    },
  ],
  "問題に示された集合の定義や演算を使います。",
  [
    "与えられた集合の要素や条件を確認します。",
    "該当する規則を適用し、条件に合う選択肢を選びます。",
  ],
);

const easyZhCN = createEasyQuestionSet(
  [
    {
      category: "集合的定义",
      question: "下面哪一项是定义明确的集合？",
      options: [
        "A. 漂亮的人组成的群体",
        "B. 小于5的自然数组成的集合",
        "C. 厚书组成的群体",
        "D. 美味食物组成的群体",
      ],
      correctOption: 1,
    },
    {
      category: "元素关系",
      question: "已知 $A = \\{2, 4, 6, 8, 10\\}$，哪项说法正确？",
      options: [
        "A. $5 \\in A$",
        "B. $6 \\notin A$",
        "C. $8 \\in A$",
        "D. $10 \\notin A$",
      ],
      correctOption: 2,
    },
    {
      category: "基数",
      question:
        "已知 $B = \\{a, b, c, d, e\\}$，集合B的元素个数 $n(B)$ 是多少？",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "空集",
      question: "下面哪一项是空集？",
      options: [
        "A. $\\{0\\}$",
        "B. 8与10之间的素数组成的集合",
        "C. $\\{\\emptyset\\}$",
        "D. 小于2的非负整数组成的集合",
      ],
      correctOption: 1,
    },
    {
      category: "集合的表示",
      question: "$\\{1, 3, 5, 7, 9\\}$ 的描述法表示是哪一项？",
      options: [
        "A. 小于10的自然数集合",
        "B. 满足 $1 \\leq x \\leq 9$ 的奇数集合",
        "C. 小于10的偶数集合",
        "D. 小于10的素数集合",
      ],
      correctOption: 1,
    },
    {
      category: "集合的表示",
      question: "大于2且小于8的自然数，列举表示为 ...",
      options: [
        "A. $\\{2, 3, 4, 5, 6, 7, 8\\}$",
        "B. $\\{3, 4, 5, 6, 7\\}$",
        "C. $\\{2, 4, 6, 8\\}$",
        "D. $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "全集",
      question:
        "已知 $A = \\{2, 4, 6\\}$，$S = \\{1, 2, 3, 4, 5, 6\\}$，A在S中的补集是 ...",
      options: [
        "A. $\\{1, 3, 5\\}$",
        "B. $\\{2, 4, 6\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{4, 5, 6\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "交集",
      question:
        "已知 $P = \\{1, 2, 3, 4, 5\\}$，$Q = \\{3, 4, 5, 6, 7\\}$，交集 $P \\cap Q$ 是 ...",
      options: [
        "A. $\\{1, 2, 6, 7\\}$",
        "B. $\\{3, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5, 6, 7\\}$",
        "D. $\\{1, 2\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "并集",
      question:
        "已知 $A = \\{1, 2, 3\\}$，$B = \\{3, 4, 5\\}$，并集 $A \\cup B$ 是 ...",
      options: [
        "A. $\\{3\\}$",
        "B. $\\{1, 2, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5\\}$",
        "D. $\\{1, 2, 3, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "子集",
      question: "下面哪一项是 $\\{1, 2, 3, 4\\}$ 的子集？",
      options: [
        "A. $\\{1, 2, 5\\}$",
        "B. $\\{0, 1, 2\\}$",
        "C. $\\{2, 3, 4\\}$",
        "D. $\\{1, 2, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "子集的个数",
      question: "集合 $A = \\{p, q, r\\}$ 有多少个子集？",
      options: ["A. 3", "B. 6", "C. 8", "D. 9"],
      correctOption: 2,
    },
    {
      category: "基数",
      question: "12的正因数是 $\\{1, 2, 3, 4, 6, 12\\}$，$n(A)$ 等于多少？",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 2,
    },
    {
      category: "相等集合",
      question:
        "已知 $A = \\{1, 2, 3\\}$，$B = \\{3, 1, 2\\}$，A与B的关系是什么？",
      options: [
        "A. $A \\subset B$",
        "B. $A \\neq B$",
        "C. $A = B$",
        "D. $B \\subset A$",
      ],
      correctOption: 2,
    },
    {
      category: "交集",
      question:
        "已知 $A = \\{a, b, c\\}$，$B = \\{d, e, f\\}$，交集 $A \\cap B$ 是 ...",
      options: [
        "A. $\\{a, b, c, d, e, f\\}$",
        "B. $\\{a, b, c\\}$",
        "C. $\\emptyset$",
        "D. $\\{d, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "并集",
      question:
        "若 $n(A) = 5$、$n(B) = 4$ 且 $n(A \\cap B) = 2$，则 $n(A \\cup B)$ 等于 ...",
      options: ["A. 5", "B. 7", "C. 9", "D. 11"],
      correctOption: 1,
    },
    {
      category: "集合的差",
      question:
        "已知 $A = \\{1, 2, 3, 4, 5\\}$，$B = \\{3, 4, 5, 6, 7\\}$，差集 $A - B$ 是 ...",
      options: [
        "A. $\\{1, 2\\}$",
        "B. $\\{6, 7\\}$",
        "C. $\\{3, 4, 5\\}$",
        "D. $\\{1, 2, 6, 7\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "子集",
      question: "空集 $\\emptyset$ 是什么集合的子集？",
      options: [
        "A. 不是任何集合",
        "B. 只有它自身",
        "C. 所有集合",
        "D. 只有其他空集",
      ],
      correctOption: 2,
    },
    {
      category: "维恩图",
      question: "在两个相交集合A、B的维恩图中，$A \\cap B$ 对应哪一部分？",
      options: [
        "A. 圆A的全部",
        "B. 圆B的全部",
        "C. A与B重叠的区域",
        "D. 两个圆外的区域",
      ],
      correctOption: 2,
    },
    {
      category: "基数",
      question: "设C为英语元音字母集合 $\\{a, e, i, o, u\\}$，$n(C)$ 等于 ...",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "全集",
      question: "集合 $\\{2, 3, 5, 7\\}$ 适合选用哪个全集？",
      options: ["A. 偶数集合", "B. 素数集合", "C. 负整数集合", "D. 分数集合"],
      correctOption: 1,
    },
    {
      category: "子集的个数",
      question: "若 $n(A) = 4$，A的子集个数是 ...",
      options: ["A. 8", "B. 12", "C. 16", "D. 24"],
      correctOption: 2,
    },
    {
      category: "补集",
      question:
        "已知 $S = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$，$A = \\{1, 3, 5, 7\\}$，补集 $A^c$ 是 ...",
      options: [
        "A. $\\{2, 4, 6, 8\\}$",
        "B. $\\{1, 3, 5, 7\\}$",
        "C. $\\{1, 2, 3, 4\\}$",
        "D. $\\{5, 6, 7, 8\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "交集与并集",
      question:
        "若 $A = \\{1, 2, 3\\}$ 且 $B = \\{1, 2, 3\\}$，则 $A \\cap B$ 是 ...",
      options: [
        "A. $\\emptyset$",
        "B. $\\{1\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{1, 2, 3, 1, 2, 3\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "子集",
      question: "$\\{x, y\\}$ 有多少个真子集？",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
      correctOption: 1,
    },
    {
      category: "集合运算",
      question:
        "已知 $A = \\{1, 2, 3, 4\\}$，$B = \\{3, 4, 5, 6\\}$，$n(A \\cup B)$ 等于 ...",
      options: ["A. 4", "B. 6", "C. 8", "D. 10"],
      correctOption: 1,
    },
    {
      category: "维恩图",
      question: "维恩图中，所有圆外但矩形内的区域表示什么？",
      options: [
        "A. 所有集合的交集",
        "B. 所有集合的并集",
        "C. 并集的补集",
        "D. 集合的差",
      ],
      correctOption: 2,
    },
    {
      category: "元素关系",
      question: "对于 $A = \\{2, 4, 6, 8, 10\\}$，哪项说法正确？",
      options: [
        "A. $7 \\in A$",
        "B. $n(A) = 4$",
        "C. $6 \\in A$",
        "D. A是素数集合",
      ],
      correctOption: 2,
    },
    {
      category: "集合的差",
      question:
        "若 $A = \\{a, b, c, d\\}$，$B = \\{c, d, e, f\\}$，则 $B - A$ 是 ...",
      options: [
        "A. $\\{a, b\\}$",
        "B. $\\{c, d\\}$",
        "C. $\\{e, f\\}$",
        "D. $\\{a, b, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "有限集与无限集",
      question: "下面哪一项是无限集？",
      options: [
        "A. 字母表中的字母集合",
        "B. 正整数集合",
        "C. 一周中各天的集合",
        "D. 一年中各月的集合",
      ],
      correctOption: 1,
    },
    {
      category: "并集",
      question: "若 $A \\cup B = A$，A与B的关系是什么？",
      options: [
        "A. $A = B$",
        "B. $B \\subseteq A$",
        "C. $A \\subseteq B$",
        "D. A与B互不相交",
      ],
      correctOption: 1,
    },
    {
      category: "交集",
      question:
        "设A为小于10的素数集合，B为小于10的奇数集合，则 $A \\cap B$ 是 ...",
      options: [
        "A. $\\{3, 5, 7\\}$",
        "B. $\\{2, 3, 5, 7\\}$",
        "C. $\\{1, 3, 5, 7, 9\\}$",
        "D. $\\{2\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "补集",
      question: "若 $n(S) = 20$ 且 $n(A) = 12$，则 $n(A^c)$ 等于 ...",
      options: ["A. 6", "B. 7", "C. 8", "D. 32"],
      correctOption: 2,
    },
    {
      category: "等势集合",
      question: "两个集合等势是指 ...",
      options: [
        "A. 它们的元素完全相同",
        "B. 它们的元素个数相同",
        "C. 它们都是空集",
        "D. 其中一个是另一个的子集",
      ],
      correctOption: 1,
    },
    {
      category: "集合运算",
      question: "关于集合运算，哪项说法是错误的？",
      options: [
        "A. $A \\cup A = A$",
        "B. $A \\cap A = A$",
        "C. $A \\cup \\emptyset = \\emptyset$",
        "D. $A \\cap \\emptyset = \\emptyset$",
      ],
      correctOption: 2,
    },
    {
      category: "维恩图",
      question:
        "已知 $A = \\{1, 2, 3, 4\\}$、$B = \\{3, 4, 5, 6\\}$、$S = \\{1, 2, 3, 4, 5, 6, 7\\}$，A和B之外的元素是 ...",
      options: [
        "A. $\\{3, 4\\}$",
        "B. $\\{1, 2\\}$",
        "C. $\\{7\\}$",
        "D. $\\{5, 6\\}$",
      ],
      correctOption: 2,
    },
  ],
  "根据题目中的集合定义或运算进行判断。",
  ["找出已知集合的元素或满足的条件。", "应用相应规则，并选择符合条件的选项。"],
);

const easyRu = createEasyQuestionSet(
  [
    {
      category: "Определение множества",
      question: "Какой пример описывает множество, заданное однозначно?",
      options: [
        "A. Группа красивых людей",
        "B. Множество натуральных чисел меньше 5",
        "C. Группа толстых книг",
        "D. Множество вкусных блюд",
      ],
      correctOption: 1,
    },
    {
      category: "Принадлежность",
      question: "Дано $A = \\{2, 4, 6, 8, 10\\}$. Какое утверждение верно?",
      options: [
        "A. $5 \\in A$",
        "B. $6 \\notin A$",
        "C. $8 \\in A$",
        "D. $10 \\notin A$",
      ],
      correctOption: 2,
    },
    {
      category: "Мощность",
      question:
        "Дано $B = \\{a, b, c, d, e\\}$. Чему равно число элементов $n(B)$?",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "Пустое множество",
      question: "Какое из перечисленных множеств является пустым?",
      options: [
        "A. $\\{0\\}$",
        "B. Множество простых чисел между 8 и 10",
        "C. $\\{\\emptyset\\}$",
        "D. Множество неотрицательных целых чисел меньше 2",
      ],
      correctOption: 1,
    },
    {
      category: "Задание множества",
      question: "Какое описание задаёт множество $\\{1, 3, 5, 7, 9\\}$?",
      options: [
        "A. Множество натуральных чисел меньше 10",
        "B. Множество нечётных чисел при $1 \\leq x \\leq 9$",
        "C. Множество чётных чисел меньше 10",
        "D. Множество простых чисел меньше 10",
      ],
      correctOption: 1,
    },
    {
      category: "Задание множества",
      question:
        "Натуральные числа, большие 2 и меньшие 8, перечислены в варианте ...",
      options: [
        "A. $\\{2, 3, 4, 5, 6, 7, 8\\}$",
        "B. $\\{3, 4, 5, 6, 7\\}$",
        "C. $\\{2, 4, 6, 8\\}$",
        "D. $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "Универсальное множество",
      question:
        "Даны $A = \\{2, 4, 6\\}$ и $S = \\{1, 2, 3, 4, 5, 6\\}$. Дополнение A в S равно ...",
      options: [
        "A. $\\{1, 3, 5\\}$",
        "B. $\\{2, 4, 6\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{4, 5, 6\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Пересечение",
      question:
        "Даны $P = \\{1, 2, 3, 4, 5\\}$ и $Q = \\{3, 4, 5, 6, 7\\}$. Пересечение $P \\cap Q$ равно ...",
      options: [
        "A. $\\{1, 2, 6, 7\\}$",
        "B. $\\{3, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5, 6, 7\\}$",
        "D. $\\{1, 2\\}$",
      ],
      correctOption: 1,
    },
    {
      category: "Объединение",
      question:
        "Даны $A = \\{1, 2, 3\\}$ и $B = \\{3, 4, 5\\}$. Объединение $A \\cup B$ равно ...",
      options: [
        "A. $\\{3\\}$",
        "B. $\\{1, 2, 4, 5\\}$",
        "C. $\\{1, 2, 3, 4, 5\\}$",
        "D. $\\{1, 2, 3, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Подмножество",
      question: "Какое множество является подмножеством $\\{1, 2, 3, 4\\}$?",
      options: [
        "A. $\\{1, 2, 5\\}$",
        "B. $\\{0, 1, 2\\}$",
        "C. $\\{2, 3, 4\\}$",
        "D. $\\{1, 2, 3, 4, 5\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Число подмножеств",
      question: "Сколько подмножеств у множества $A = \\{p, q, r\\}$?",
      options: ["A. 3", "B. 6", "C. 8", "D. 9"],
      correctOption: 2,
    },
    {
      category: "Мощность",
      question:
        "Положительные делители 12 образуют $\\{1, 2, 3, 4, 6, 12\\}$. Чему равно $n(A)$?",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 2,
    },
    {
      category: "Равные множества",
      question:
        "Даны $A = \\{1, 2, 3\\}$ и $B = \\{3, 1, 2\\}$. Как связаны A и B?",
      options: [
        "A. $A \\subset B$",
        "B. $A \\neq B$",
        "C. $A = B$",
        "D. $B \\subset A$",
      ],
      correctOption: 2,
    },
    {
      category: "Пересечение",
      question:
        "Даны $A = \\{a, b, c\\}$ и $B = \\{d, e, f\\}$. Пересечение $A \\cap B$ равно ...",
      options: [
        "A. $\\{a, b, c, d, e, f\\}$",
        "B. $\\{a, b, c\\}$",
        "C. $\\emptyset$",
        "D. $\\{d, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Объединение",
      question:
        "Если $n(A) = 5$, $n(B) = 4$ и $n(A \\cap B) = 2$, то $n(A \\cup B)$ равно ...",
      options: ["A. 5", "B. 7", "C. 9", "D. 11"],
      correctOption: 1,
    },
    {
      category: "Разность множеств",
      question:
        "Даны $A = \\{1, 2, 3, 4, 5\\}$ и $B = \\{3, 4, 5, 6, 7\\}$. Разность $A - B$ равна ...",
      options: [
        "A. $\\{1, 2\\}$",
        "B. $\\{6, 7\\}$",
        "C. $\\{3, 4, 5\\}$",
        "D. $\\{1, 2, 6, 7\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Подмножество",
      question: "Пустое множество $\\emptyset$ является подмножеством ...",
      options: [
        "A. Ни одного множества",
        "B. Только самого себя",
        "C. Любого множества",
        "D. Только других пустых множеств",
      ],
      correctOption: 2,
    },
    {
      category: "Диаграммы Венна",
      question:
        "На диаграмме Венна двух пересекающихся множеств A и B область $A \\cap B$ — это ...",
      options: [
        "A. Весь круг A",
        "B. Весь круг B",
        "C. Область пересечения кругов A и B",
        "D. Область вне обоих кругов",
      ],
      correctOption: 2,
    },
    {
      category: "Мощность",
      question:
        "Пусть C — множество английских гласных $\\{a, e, i, o, u\\}$. Чему равно $n(C)$?",
      options: ["A. 4", "B. 5", "C. 6", "D. 7"],
      correctOption: 1,
    },
    {
      category: "Универсальное множество",
      question:
        "Какое универсальное множество подходит для $\\{2, 3, 5, 7\\}$?",
      options: [
        "A. Множество чётных чисел",
        "B. Множество простых чисел",
        "C. Множество отрицательных целых чисел",
        "D. Множество дробей",
      ],
      correctOption: 1,
    },
    {
      category: "Число подмножеств",
      question: "Если $n(A) = 4$, число подмножеств A равно ...",
      options: ["A. 8", "B. 12", "C. 16", "D. 24"],
      correctOption: 2,
    },
    {
      category: "Дополнение",
      question:
        "Даны $S = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$ и $A = \\{1, 3, 5, 7\\}$. Дополнение $A^c$ равно ...",
      options: [
        "A. $\\{2, 4, 6, 8\\}$",
        "B. $\\{1, 3, 5, 7\\}$",
        "C. $\\{1, 2, 3, 4\\}$",
        "D. $\\{5, 6, 7, 8\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Пересечение и объединение",
      question:
        "Если $A = \\{1, 2, 3\\}$ и $B = \\{1, 2, 3\\}$, то $A \\cap B$ равно ...",
      options: [
        "A. $\\emptyset$",
        "B. $\\{1\\}$",
        "C. $\\{1, 2, 3\\}$",
        "D. $\\{1, 2, 3, 1, 2, 3\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Подмножество",
      question: "Сколько собственных подмножеств у $\\{x, y\\}$?",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
      correctOption: 1,
    },
    {
      category: "Операции над множествами",
      question:
        "Даны $A = \\{1, 2, 3, 4\\}$ и $B = \\{3, 4, 5, 6\\}$. Чему равно $n(A \\cup B)$?",
      options: ["A. 4", "B. 6", "C. 8", "D. 10"],
      correctOption: 1,
    },
    {
      category: "Диаграммы Венна",
      question:
        "На диаграмме Венна область вне всех кругов, но внутри прямоугольника, обозначает ...",
      options: [
        "A. Пересечение всех множеств",
        "B. Объединение всех множеств",
        "C. Дополнение объединения",
        "D. Разность множеств",
      ],
      correctOption: 2,
    },
    {
      category: "Принадлежность",
      question: "Для $A = \\{2, 4, 6, 8, 10\\}$ какое утверждение верно?",
      options: [
        "A. $7 \\in A$",
        "B. $n(A) = 4$",
        "C. $6 \\in A$",
        "D. A — множество простых чисел",
      ],
      correctOption: 2,
    },
    {
      category: "Разность множеств",
      question:
        "Если $A = \\{a, b, c, d\\}$ и $B = \\{c, d, e, f\\}$, то $B - A$ равно ...",
      options: [
        "A. $\\{a, b\\}$",
        "B. $\\{c, d\\}$",
        "C. $\\{e, f\\}$",
        "D. $\\{a, b, e, f\\}$",
      ],
      correctOption: 2,
    },
    {
      category: "Конечные и бесконечные множества",
      question: "Какое множество является бесконечным?",
      options: [
        "A. Множество букв алфавита",
        "B. Множество положительных целых чисел",
        "C. Множество дней недели",
        "D. Множество месяцев года",
      ],
      correctOption: 1,
    },
    {
      category: "Объединение",
      question: "Если $A \\cup B = A$, как связаны A и B?",
      options: [
        "A. $A = B$",
        "B. $B \\subseteq A$",
        "C. $A \\subseteq B$",
        "D. A и B не пересекаются",
      ],
      correctOption: 1,
    },
    {
      category: "Пересечение",
      question:
        "Пусть A — простые числа меньше 10, а B — нечётные числа меньше 10. Тогда $A \\cap B$ равно ...",
      options: [
        "A. $\\{3, 5, 7\\}$",
        "B. $\\{2, 3, 5, 7\\}$",
        "C. $\\{1, 3, 5, 7, 9\\}$",
        "D. $\\{2\\}$",
      ],
      correctOption: 0,
    },
    {
      category: "Дополнение",
      question: "Если $n(S) = 20$ и $n(A) = 12$, то $n(A^c)$ равно ...",
      options: ["A. 6", "B. 7", "C. 8", "D. 32"],
      correctOption: 2,
    },
    {
      category: "Равномощные множества",
      question: "Два множества называются равномощными, если ...",
      options: [
        "A. Их элементы полностью совпадают",
        "B. В них одинаковое число элементов",
        "C. Оба множества пусты",
        "D. Одно является подмножеством другого",
      ],
      correctOption: 1,
    },
    {
      category: "Операции над множествами",
      question: "Какое утверждение об операциях над множествами неверно?",
      options: [
        "A. $A \\cup A = A$",
        "B. $A \\cap A = A$",
        "C. $A \\cup \\emptyset = \\emptyset$",
        "D. $A \\cap \\emptyset = \\emptyset$",
      ],
      correctOption: 2,
    },
    {
      category: "Диаграммы Венна",
      question:
        "Даны $A = \\{1, 2, 3, 4\\}$, $B = \\{3, 4, 5, 6\\}$ и $S = \\{1, 2, 3, 4, 5, 6, 7\\}$. Элементы вне A и B — это ...",
      options: [
        "A. $\\{3, 4\\}$",
        "B. $\\{1, 2\\}$",
        "C. $\\{7\\}$",
        "D. $\\{5, 6\\}$",
      ],
      correctOption: 2,
    },
  ],
  "Используйте определение множества или операцию, указанную в условии.",
  [
    "Определите элементы заданных множеств или выполненные условия.",
    "Примените подходящее правило и выберите соответствующий вариант.",
  ],
);

const easyId: Record<number, EasyQuestionTranslation> = {};

type MediumQuestionRow = EasyQuestionRow & {
  genericConcept: string;
  genericSteps: [string, string];
  statements?: { text: string; isCorrect: boolean }[];
};

const createMediumQuestionSet = (
  rows: MediumQuestionRow[],
): Record<number, EasyQuestionTranslation> =>
  rows.reduce<Record<number, EasyQuestionTranslation>>(
    (questions, row, index) => {
      questions[index + 36] = {
        category: row.category,
        question: row.question,
        options: row.options,
        correctAnswer: row.options[row.correctOption],
        genericConcept: row.genericConcept,
        genericSteps: row.genericSteps,
      };
      return questions;
    },
    {},
  );

const mediumEn = createMediumQuestionSet([
  {
    category: "Contextual",
    question:
      "In a class of 36 students, 23 like Mathematics, 20 like Science, and 8 like both. How many students like neither?",
    options: [
      "A. 1 student",
      "B. 3 students",
      "C. 5 students",
      "D. 7 students",
    ],
    correctOption: 0,
    genericConcept: "Use inclusion-exclusion.",
    genericSteps: ["Find $n(M\\cup I)$.", "Subtract the union from the total."],
  },
  {
    category: "Contextual",
    question:
      "Among 40 students, 25 like football, 18 like basketball, and 7 like both. How many students like neither?",
    options: [
      "A. 3 students",
      "B. 4 students",
      "C. 5 students",
      "D. 6 students",
    ],
    correctOption: 1,
    genericConcept: "Use inclusion-exclusion.",
    genericSteps: [
      "Add both sports totals and remove the overlap.",
      "Subtract the union from 40.",
    ],
  },
  {
    category: "Venn Diagrams",
    question:
      "For three sets, $n(A)=15$, $n(B)=12$, $n(C)=10$, $n(A\\cap B)=5$, $n(B\\cap C)=4$, $n(A\\cap C)=3$, and $n(A\\cap B\\cap C)=2$. Find $n(A\\cup B\\cup C)$.",
    options: ["A. 25", "B. 27", "C. 29", "D. 31"],
    correctOption: 1,
    genericConcept: "Apply three-set inclusion-exclusion.",
    genericSteps: [
      "Add the three set totals.",
      "Subtract pairwise intersections and add the triple intersection.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Let $S=\\{1,2,3,\\ldots,15\\}$, A be the even numbers, and B be the multiples of 3. Find $n(A\\cap B)$.",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "The intersection contains multiples of 6.",
    genericSteps: [
      "List even numbers in S.",
      "List multiples of 3 and select their common elements.",
    ],
  },
  {
    category: "UN",
    question:
      "Of 50 people, 30 like tea, 35 like coffee, and every person likes at least one. How many like both?",
    options: ["A. 10 people", "B. 15 people", "C. 20 people", "D. 25 people"],
    correctOption: 1,
    genericConcept: "Use inclusion-exclusion when the union equals S.",
    genericSteps: [
      "Write $n(S)=n(T)+n(K)-n(T\\cap K)$.",
      "Solve for the overlap.",
    ],
  },
  {
    category: "Subsets",
    question:
      "Given $A=\\{1,2,3,4,5\\}$, how many 3-element subsets does A have?",
    options: ["A. 8", "B. 10", "C. 12", "D. 15"],
    correctOption: 1,
    genericConcept: "Use combinations to count subsets.",
    genericSteps: ["Set $n=5$ and $r=3$.", "Calculate $C(5,3)$."],
  },
  {
    category: "ANBK",
    question:
      "Given $S=\\{1,2,\\ldots,20\\}$, let A be the primes and B be the even numbers. Find $n(A^c\\cap B)$.",
    options: ["A. 8", "B. 9", "C. 10", "D. 11"],
    correctOption: 1,
    genericConcept: "Take even numbers that are not prime.",
    genericSteps: [
      "Count even numbers in S.",
      "Remove the only even prime, 2.",
    ],
  },
  {
    category: "Contextual",
    question:
      "A survey of 100 residents found 60 have TVs, 45 have refrigerators, and 20 have both. How many have neither?",
    options: ["A. 10 people", "B. 15 people", "C. 20 people", "D. 25 people"],
    correctOption: 1,
    genericConcept: "Find the union, then subtract it from S.",
    genericSteps: [
      "Apply $n(T\\cup R)=n(T)+n(R)-n(T\\cap R)$.",
      "Subtract the union from 100.",
    ],
  },
  {
    category: "TKA",
    question:
      "Given $n(S)=50$, $n(A)=30$, $n(B)=25$, and $n((A\\cup B)^c)=5$, find $n(A\\cap B)$.",
    options: ["A. 5", "B. 8", "C. 10", "D. 12"],
    correctOption: 2,
    genericConcept: "Find the union before finding the intersection.",
    genericSteps: [
      "Use $n(A\\cup B)=n(S)-n((A\\cup B)^c)$.",
      "Subtract the union from $n(A)+n(B)$.",
    ],
  },
  {
    category: "Subsets",
    question: "Given $A\\subseteq B$, $n(A)=3$, and $n(B)=5$, find $n(B-A)$.",
    options: ["A. 1", "B. 2", "C. 3", "D. 8"],
    correctOption: 1,
    genericConcept: "For $A\\subseteq B$, remove A's elements from B.",
    genericSteps: ["Apply $n(B-A)=n(B)-n(A)$.", "Calculate $5-3$."],
  },
  {
    category: "UN",
    question:
      "Of 45 Grade 7 students, 28 join Scouts, 20 join Red Cross Youth, and 8 join both. How many join neither?",
    options: [
      "A. 3 students",
      "B. 5 students",
      "C. 7 students",
      "D. 9 students",
    ],
    correctOption: 1,
    genericConcept: "Find the union of both extracurricular groups.",
    genericSteps: [
      "Add 28 and 20, then subtract 8.",
      "Subtract the union from 45.",
    ],
  },
  {
    category: "Set Operations",
    question:
      "Given $A=\\{1,2,3,4,5\\}$, $B=\\{4,5,6,7\\}$, and $S=\\{1,2,\\ldots,8\\}$, find $(A\\cup B)^c$.",
    options: [
      "A. $\\{6,7,8\\}$",
      "B. $\\{8\\}$",
      "C. $\\{1,2,3\\}$",
      "D. $\\emptyset$",
    ],
    correctOption: 1,
    genericConcept: "Find elements in S but outside $A\\cup B$.",
    genericSteps: ["List $A\\cup B$.", "Remove that union from S."],
  },
  {
    category: "HOTS",
    question:
      "If $A$ is the solution set of $x^2-5x+6=0$ and $B$ is the solution set of $x^2-4=0$, find $A\\cup B$.",
    options: [
      "A. $\\{2,3\\}$",
      "B. $\\{-2,2,3\\}$",
      "C. $\\{2\\}$",
      "D. $\\{-2,2,3,4\\}$",
    ],
    correctOption: 1,
    genericConcept: "Solve both equations, then combine their solution sets.",
    genericSteps: ["Factor $x^2-5x+6$.", "Factor $x^2-4$ and form the union."],
  },
  {
    category: "TKA",
    question:
      "If $n(A-B)=7$, $n(A\\cap B)=5$, and $n(B-A)=9$, find $n(A\\cup B)$.",
    options: ["A. 16", "B. 18", "C. 21", "D. 26"],
    correctOption: 2,
    genericConcept: "A union consists of three disjoint regions.",
    genericSteps: ["Add $n(A-B)$.", "Add $n(A\\cap B)$ and $n(B-A)$."],
  },
  {
    category: "UN",
    question: "In a Venn diagram, which region represents elements in A only?",
    options: [
      "A. The intersection of A and B",
      "B. The part of A outside B",
      "C. The whole region of B",
      "D. The region outside both",
    ],
    correctOption: 1,
    genericConcept: "A-only means $A-B$.",
    genericSteps: [
      "Exclude every element also in B.",
      "Choose the part of A outside the overlap.",
    ],
  },
]);

const mediumMsMY = createMediumQuestionSet([
  {
    category: "Kontekstual",
    question:
      "Dalam kelas 36 orang, 23 suka Matematik, 20 suka Sains, dan 8 suka kedua-duanya. Berapa orang tidak suka kedua-duanya?",
    options: ["A. 1 orang", "B. 3 orang", "C. 5 orang", "D. 7 orang"],
    correctOption: 0,
    genericConcept: "Gunakan prinsip inklusi-eksklusi.",
    genericSteps: [
      "Cari $n(M\\cup I)$.",
      "Tolakkan kesatuan itu daripada jumlah.",
    ],
  },
  {
    category: "Kontekstual",
    question:
      "Daripada 40 pelajar, 25 suka bola sepak, 18 suka bola keranjang, dan 7 suka kedua-duanya. Berapa pelajar tidak suka kedua-duanya?",
    options: ["A. 3 pelajar", "B. 4 pelajar", "C. 5 pelajar", "D. 6 pelajar"],
    correctOption: 1,
    genericConcept: "Gunakan prinsip inklusi-eksklusi.",
    genericSteps: [
      "Tambah kedua-dua jumlah dan buang pertindihan.",
      "Tolakkan hasilnya daripada 40.",
    ],
  },
  {
    category: "Rajah Venn",
    question:
      "Bagi tiga set dengan $n(A)=15$, $n(B)=12$, $n(C)=10$, $n(A\\cap B)=5$, $n(B\\cap C)=4$, $n(A\\cap C)=3$, dan $n(A\\cap B\\cap C)=2$, cari $n(A\\cup B\\cup C)$.",
    options: ["A. 25", "B. 27", "C. 29", "D. 31"],
    correctOption: 1,
    genericConcept: "Gunakan inklusi-eksklusi tiga set.",
    genericSteps: [
      "Tambah jumlah ketiga-tiga set.",
      "Tolak persilangan pasangan dan tambah persilangan tiga set.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Diberi $S=\\{1,2,3,\\ldots,15\\}$, A ialah nombor genap dan B ialah gandaan 3. Cari $n(A\\cap B)$.",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "Persilangan ialah gandaan 6.",
    genericSteps: [
      "Senaraikan nombor genap dalam S.",
      "Cari unsur sepunya dengan gandaan 3.",
    ],
  },
  {
    category: "UN",
    question:
      "Daripada 50 orang, 30 suka teh, 35 suka kopi, dan semua suka sekurang-kurangnya satu. Berapa suka kedua-duanya?",
    options: ["A. 10 orang", "B. 15 orang", "C. 20 orang", "D. 25 orang"],
    correctOption: 1,
    genericConcept: "Gunakan inklusi-eksklusi apabila kesatuan sama dengan S.",
    genericSteps: [
      "Tulis $n(S)=n(T)+n(K)-n(T\\cap K)$.",
      "Selesaikan pertindihan itu.",
    ],
  },
  {
    category: "Subset",
    question:
      "Diberi $A=\\{1,2,3,4,5\\}$, berapa banyak subset yang mempunyai tepat 3 unsur?",
    options: ["A. 8", "B. 10", "C. 12", "D. 15"],
    correctOption: 1,
    genericConcept: "Gunakan kombinasi untuk mengira subset.",
    genericSteps: ["Tetapkan $n=5$ dan $r=3$.", "Hitung $C(5,3)$."],
  },
  {
    category: "ANBK",
    question:
      "Diberi $S=\\{1,2,\\ldots,20\\}$, A ialah nombor perdana dan B ialah nombor genap. Cari $n(A^c\\cap B)$.",
    options: ["A. 8", "B. 9", "C. 10", "D. 11"],
    correctOption: 1,
    genericConcept: "Ambil nombor genap yang bukan perdana.",
    genericSteps: [
      "Kira nombor genap dalam S.",
      "Buang satu-satunya nombor genap perdana, iaitu 2.",
    ],
  },
  {
    category: "Kontekstual",
    question:
      "Tinjauan 100 penduduk: 60 memiliki TV, 45 memiliki peti sejuk, dan 20 memiliki kedua-duanya. Berapa yang tidak memiliki kedua-duanya?",
    options: ["A. 10 orang", "B. 15 orang", "C. 20 orang", "D. 25 orang"],
    correctOption: 1,
    genericConcept: "Cari kesatuan, kemudian tolak daripada S.",
    genericSteps: [
      "Gunakan $n(T\\cup R)=n(T)+n(R)-n(T\\cap R)$.",
      "Tolakkan kesatuan daripada 100.",
    ],
  },
  {
    category: "TKA",
    question:
      "Diberi $n(S)=50$, $n(A)=30$, $n(B)=25$, dan $n((A\\cup B)^c)=5$, cari $n(A\\cap B)$.",
    options: ["A. 5", "B. 8", "C. 10", "D. 12"],
    correctOption: 2,
    genericConcept: "Cari kesatuan sebelum mencari persilangan.",
    genericSteps: [
      "Gunakan $n(A\\cup B)=n(S)-n((A\\cup B)^c)$.",
      "Tolakkan kesatuan daripada $n(A)+n(B)$.",
    ],
  },
  {
    category: "Subset",
    question: "Diberi $A\\subseteq B$, $n(A)=3$, dan $n(B)=5$, cari $n(B-A)$.",
    options: ["A. 1", "B. 2", "C. 3", "D. 8"],
    correctOption: 1,
    genericConcept: "Untuk $A\\subseteq B$, buang unsur A daripada B.",
    genericSteps: ["Gunakan $n(B-A)=n(B)-n(A)$.", "Hitung $5-3$."],
  },
  {
    category: "UN",
    question:
      "Daripada 45 pelajar Tingkatan 1, 28 menyertai pengakap, 20 menyertai BSMM, dan 8 menyertai kedua-duanya. Berapa yang tidak menyertai mana-mana?",
    options: ["A. 3 pelajar", "B. 5 pelajar", "C. 7 pelajar", "D. 9 pelajar"],
    correctOption: 1,
    genericConcept: "Cari kesatuan kedua-dua kegiatan.",
    genericSteps: [
      "Tambah 28 dan 20, kemudian tolak 8.",
      "Tolakkan kesatuan daripada 45.",
    ],
  },
  {
    category: "Operasi Set",
    question:
      "Diberi $A=\\{1,2,3,4,5\\}$, $B=\\{4,5,6,7\\}$, dan $S=\\{1,2,\\ldots,8\\}$, cari $(A\\cup B)^c$.",
    options: [
      "A. $\\{6,7,8\\}$",
      "B. $\\{8\\}$",
      "C. $\\{1,2,3\\}$",
      "D. $\\emptyset$",
    ],
    correctOption: 1,
    genericConcept: "Cari unsur dalam S tetapi di luar $A\\cup B$.",
    genericSteps: ["Senaraikan $A\\cup B$.", "Buang kesatuan itu daripada S."],
  },
  {
    category: "HOTS",
    question:
      "Jika A ialah set penyelesaian $x^2-5x+6=0$ dan B ialah set penyelesaian $x^2-4=0$, cari $A\\cup B$.",
    options: [
      "A. $\\{2,3\\}$",
      "B. $\\{-2,2,3\\}$",
      "C. $\\{2\\}$",
      "D. $\\{-2,2,3,4\\}$",
    ],
    correctOption: 1,
    genericConcept:
      "Selesaikan kedua-dua persamaan, kemudian gabungkan penyelesaiannya.",
    genericSteps: [
      "Faktorkan $x^2-5x+6$.",
      "Faktorkan $x^2-4$ dan bentuk kesatuan.",
    ],
  },
  {
    category: "TKA",
    question:
      "Jika $n(A-B)=7$, $n(A\\cap B)=5$, dan $n(B-A)=9$, cari $n(A\\cup B)$.",
    options: ["A. 16", "B. 18", "C. 21", "D. 26"],
    correctOption: 2,
    genericConcept: "Kesatuan terdiri daripada tiga kawasan berasingan.",
    genericSteps: ["Tambah $n(A-B)$.", "Tambah $n(A\\cap B)$ dan $n(B-A)$."],
  },
  {
    category: "UN",
    question:
      "Dalam rajah Venn, kawasan yang manakah mewakili unsur hanya dalam A?",
    options: [
      "A. Kawasan persilangan A dan B",
      "B. Bahagian A di luar B",
      "C. Seluruh kawasan B",
      "D. Kawasan di luar keduanya",
    ],
    correctOption: 1,
    genericConcept: "Hanya A bermaksud $A-B$.",
    genericSteps: [
      "Buang unsur yang juga dalam B.",
      "Pilih bahagian A di luar pertindihan.",
    ],
  },
]);

const mediumJa = createMediumQuestionSet([
  {
    category: "文章題",
    question:
      "36人のクラスで、23人が数学、20人が理科、8人が両方好きです。どちらも好きではない人は何人ですか？",
    options: ["A. 1人", "B. 3人", "C. 5人", "D. 7人"],
    correctOption: 0,
    genericConcept: "包除原理を使います。",
    genericSteps: [
      "$n(M\\cup I)$ を求めます。",
      "和集合の人数を全体から引きます。",
    ],
  },
  {
    category: "文章題",
    question:
      "40人の生徒で、サッカーが好きな人25人、バスケットボールが好きな人18人、両方好きな人7人です。どちらも好きではない人は何人ですか？",
    options: ["A. 3人", "B. 4人", "C. 5人", "D. 6人"],
    correctOption: 1,
    genericConcept: "包除原理を使います。",
    genericSteps: [
      "両方の人数を足し、重なりを引きます。",
      "和集合を40から引きます。",
    ],
  },
  {
    category: "ベン図",
    question:
      "3つの集合について、$n(A)=15$、$n(B)=12$、$n(C)=10$、$n(A\\cap B)=5$、$n(B\\cap C)=4$、$n(A\\cap C)=3$、$n(A\\cap B\\cap C)=2$ のとき、$n(A\\cup B\\cup C)$ を求めなさい。",
    options: ["A. 25", "B. 27", "C. 29", "D. 31"],
    correctOption: 1,
    genericConcept: "3集合の包除原理を使います。",
    genericSteps: [
      "3つの集合の要素数を足します。",
      "対ごとの共通部分を引き、3つの共通部分を加えます。",
    ],
  },
  {
    category: "ANBK",
    question:
      "$S=\\{1,2,3,\\ldots,15\\}$、Aを偶数の集合、Bを3の倍数の集合とします。$n(A\\cap B)$ はいくつですか？",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "共通部分は6の倍数です。",
    genericSteps: [
      "S内の偶数を列挙します。",
      "3の倍数と共通する要素を選びます。",
    ],
  },
  {
    category: "UN",
    question:
      "50人について、紅茶が好きな人30人、コーヒーが好きな人35人で、全員が少なくとも一方を好きです。両方好きな人は何人ですか？",
    options: ["A. 10人", "B. 15人", "C. 20人", "D. 25人"],
    correctOption: 1,
    genericConcept: "和集合がSと等しいときは包除原理を使います。",
    genericSteps: [
      "$n(S)=n(T)+n(K)-n(T\\cap K)$ とします。",
      "共通部分を求めます。",
    ],
  },
  {
    category: "部分集合",
    question:
      "$A=\\{1,2,3,4,5\\}$ のとき、ちょうど3個の要素を持つ部分集合はいくつありますか？",
    options: ["A. 8", "B. 10", "C. 12", "D. 15"],
    correctOption: 1,
    genericConcept: "組合せを使って部分集合を数えます。",
    genericSteps: ["$n=5$、$r=3$ とします。", "$C(5,3)$ を計算します。"],
  },
  {
    category: "ANBK",
    question:
      "$S=\\{1,2,\\ldots,20\\}$、Aを素数、Bを偶数の集合とします。$n(A^c\\cap B)$ を求めなさい。",
    options: ["A. 8", "B. 9", "C. 10", "D. 11"],
    correctOption: 1,
    genericConcept: "素数ではない偶数を数えます。",
    genericSteps: [
      "S内の偶数を数えます。",
      "偶数かつ素数である2だけを除きます。",
    ],
  },
  {
    category: "文章題",
    question:
      "100人の住民を調査したところ、テレビを持つ人60人、冷蔵庫を持つ人45人、両方を持つ人20人です。どちらも持たない人は何人ですか？",
    options: ["A. 10人", "B. 15人", "C. 20人", "D. 25人"],
    correctOption: 1,
    genericConcept: "和集合を求め、それをSから引きます。",
    genericSteps: [
      "$n(T\\cup R)=n(T)+n(R)-n(T\\cap R)$ を使います。",
      "和集合を100から引きます。",
    ],
  },
  {
    category: "TKA",
    question:
      "$n(S)=50$、$n(A)=30$、$n(B)=25$、$n((A\\cup B)^c)=5$ のとき、$n(A\\cap B)$ を求めなさい。",
    options: ["A. 5", "B. 8", "C. 10", "D. 12"],
    correctOption: 2,
    genericConcept: "共通部分の前に和集合を求めます。",
    genericSteps: [
      "$n(A\\cup B)=n(S)-n((A\\cup B)^c)$ を使います。",
      "$n(A)+n(B)$から和集合を引きます。",
    ],
  },
  {
    category: "部分集合",
    question:
      "$A\\subseteq B$、$n(A)=3$、$n(B)=5$ のとき、$n(B-A)$ を求めなさい。",
    options: ["A. 1", "B. 2", "C. 3", "D. 8"],
    correctOption: 1,
    genericConcept: "$A\\subseteq B$ では、BからAの要素を除きます。",
    genericSteps: ["$n(B-A)=n(B)-n(A)$ を使います。", "$5-3$ を計算します。"],
  },
  {
    category: "UN",
    question:
      "中学1年生45人のうち、28人がボーイスカウト、20人が赤十字奉仕団、8人が両方に参加しています。どちらにも参加しない人は何人ですか？",
    options: ["A. 3人", "B. 5人", "C. 7人", "D. 9人"],
    correctOption: 1,
    genericConcept: "2つの活動の和集合を求めます。",
    genericSteps: [
      "28と20を足し、重なりの8を引きます。",
      "和集合を45から引きます。",
    ],
  },
  {
    category: "集合の演算",
    question:
      "$A=\\{1,2,3,4,5\\}$、$B=\\{4,5,6,7\\}$、$S=\\{1,2,\\ldots,8\\}$ のとき、$(A\\cup B)^c$ を求めなさい。",
    options: [
      "A. $\\{6,7,8\\}$",
      "B. $\\{8\\}$",
      "C. $\\{1,2,3\\}$",
      "D. $\\emptyset$",
    ],
    correctOption: 1,
    genericConcept: "S内で$A\\cup B$に属さない要素を求めます。",
    genericSteps: ["$A\\cup B$ を列挙します。", "和集合をSから除きます。"],
  },
  {
    category: "HOTS",
    question:
      "Aを$x^2-5x+6=0$の解の集合、Bを$x^2-4=0$の解の集合とするとき、$A\\cup B$ を求めなさい。",
    options: [
      "A. $\\{2,3\\}$",
      "B. $\\{-2,2,3\\}$",
      "C. $\\{2\\}$",
      "D. $\\{-2,2,3,4\\}$",
    ],
    correctOption: 1,
    genericConcept: "2つの方程式を解き、その解集合を合わせます。",
    genericSteps: [
      "$x^2-5x+6$ を因数分解します。",
      "$x^2-4$ を因数分解し、和集合を作ります。",
    ],
  },
  {
    category: "TKA",
    question:
      "$n(A-B)=7$、$n(A\\cap B)=5$、$n(B-A)=9$ のとき、$n(A\\cup B)$ を求めなさい。",
    options: ["A. 16", "B. 18", "C. 21", "D. 26"],
    correctOption: 2,
    genericConcept: "和集合は重ならない3つの領域でできています。",
    genericSteps: [
      "$n(A-B)$ を加えます。",
      "$n(A\\cap B)$ と $n(B-A)$ を加えます。",
    ],
  },
  {
    category: "UN",
    question: "ベン図で、Aだけに属する要素を表す領域はどれですか？",
    options: [
      "A. AとBの共通部分",
      "B. Bの外側にあるAの部分",
      "C. Bの領域全体",
      "D. 両方の外側の領域",
    ],
    correctOption: 1,
    genericConcept: "Aだけは $A-B$ を表します。",
    genericSteps: [
      "Bにも属する要素を除きます。",
      "重なりの外側にあるAを選びます。",
    ],
  },
]);

const mediumZhCN = createMediumQuestionSet([
  {
    category: "情境题",
    question:
      "一个班有36名学生，其中23名喜欢数学，20名喜欢科学，8名两者都喜欢。有多少人两者都不喜欢？",
    options: ["A. 1人", "B. 3人", "C. 5人", "D. 7人"],
    correctOption: 0,
    genericConcept: "使用容斥原理。",
    genericSteps: ["求 $n(M\\cup I)$。", "用总人数减去并集人数。"],
  },
  {
    category: "情境题",
    question:
      "40名学生中，25名喜欢足球，18名喜欢篮球，7名两者都喜欢。有多少人两者都不喜欢？",
    options: ["A. 3人", "B. 4人", "C. 5人", "D. 6人"],
    correctOption: 1,
    genericConcept: "使用容斥原理。",
    genericSteps: ["相加后减去重叠人数。", "用40减去并集人数。"],
  },
  {
    category: "维恩图",
    question:
      "对于三个集合，已知 $n(A)=15$、$n(B)=12$、$n(C)=10$、$n(A\\cap B)=5$、$n(B\\cap C)=4$、$n(A\\cap C)=3$、$n(A\\cap B\\cap C)=2$，求 $n(A\\cup B\\cup C)$。",
    options: ["A. 25", "B. 27", "C. 29", "D. 31"],
    correctOption: 1,
    genericConcept: "使用三个集合的容斥原理。",
    genericSteps: [
      "先相加三个集合的元素数。",
      "减去两两交集，再加上三重交集。",
    ],
  },
  {
    category: "ANBK",
    question:
      "已知 $S=\\{1,2,3,\\ldots,15\\}$，A是偶数集合，B是3的倍数集合，求 $n(A\\cap B)$。",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "交集中的数都是6的倍数。",
    genericSteps: ["列出S中的偶数。", "找出与3的倍数相同的元素。"],
  },
  {
    category: "UN",
    question:
      "50人中，30人喜欢茶，35人喜欢咖啡，且每人至少喜欢一种。两者都喜欢的人有多少？",
    options: ["A. 10人", "B. 15人", "C. 20人", "D. 25人"],
    correctOption: 1,
    genericConcept: "并集等于S时，使用容斥原理。",
    genericSteps: ["写出 $n(S)=n(T)+n(K)-n(T\\cap K)$。", "解出交集人数。"],
  },
  {
    category: "子集",
    question: "已知 $A=\\{1,2,3,4,5\\}$，其中恰有3个元素的子集有多少个？",
    options: ["A. 8", "B. 10", "C. 12", "D. 15"],
    correctOption: 1,
    genericConcept: "使用组合数计算子集个数。",
    genericSteps: ["令 $n=5$、$r=3$。", "计算 $C(5,3)$。"],
  },
  {
    category: "ANBK",
    question:
      "已知 $S=\\{1,2,\\ldots,20\\}$，A是素数集合，B是偶数集合，求 $n(A^c\\cap B)$。",
    options: ["A. 8", "B. 9", "C. 10", "D. 11"],
    correctOption: 1,
    genericConcept: "取出不是素数的偶数。",
    genericSteps: ["数出S中的偶数。", "去掉唯一的偶素数2。"],
  },
  {
    category: "情境题",
    question:
      "调查100位居民：60人有电视，45人有冰箱，20人两者都有。两者都没有的居民有多少人？",
    options: ["A. 10人", "B. 15人", "C. 20人", "D. 25人"],
    correctOption: 1,
    genericConcept: "先求并集，再从S中减去。",
    genericSteps: [
      "使用 $n(T\\cup R)=n(T)+n(R)-n(T\\cap R)$。",
      "用100减去并集人数。",
    ],
  },
  {
    category: "TKA",
    question:
      "已知 $n(S)=50$、$n(A)=30$、$n(B)=25$，且 $n((A\\cup B)^c)=5$，求 $n(A\\cap B)$。",
    options: ["A. 5", "B. 8", "C. 10", "D. 12"],
    correctOption: 2,
    genericConcept: "先求并集，再求交集。",
    genericSteps: [
      "使用 $n(A\\cup B)=n(S)-n((A\\cup B)^c)$。",
      "用$n(A)+n(B)$减去并集。",
    ],
  },
  {
    category: "子集",
    question: "已知 $A\\subseteq B$，$n(A)=3$，$n(B)=5$，求 $n(B-A)$。",
    options: ["A. 1", "B. 2", "C. 3", "D. 8"],
    correctOption: 1,
    genericConcept: "当 $A\\subseteq B$ 时，从B中去掉A的元素。",
    genericSteps: ["使用 $n(B-A)=n(B)-n(A)$。", "计算 $5-3$。"],
  },
  {
    category: "UN",
    question:
      "45名七年级学生中，28人参加童军，20人参加红十字青年，8人两项都参加。两项都不参加的有多少人？",
    options: ["A. 3人", "B. 5人", "C. 7人", "D. 9人"],
    correctOption: 1,
    genericConcept: "先求两个活动的并集。",
    genericSteps: ["28加20，再减去重叠的8。", "用45减去并集人数。"],
  },
  {
    category: "集合运算",
    question:
      "已知 $A=\\{1,2,3,4,5\\}$、$B=\\{4,5,6,7\\}$、$S=\\{1,2,\\ldots,8\\}$，求 $(A\\cup B)^c$。",
    options: [
      "A. $\\{6,7,8\\}$",
      "B. $\\{8\\}$",
      "C. $\\{1,2,3\\}$",
      "D. $\\emptyset$",
    ],
    correctOption: 1,
    genericConcept: "寻找S中不属于$A\\cup B$的元素。",
    genericSteps: ["列出 $A\\cup B$。", "用S减去这个并集。"],
  },
  {
    category: "HOTS",
    question:
      "若A是方程 $x^2-5x+6=0$ 的解集，B是方程 $x^2-4=0$ 的解集，求 $A\\cup B$。",
    options: [
      "A. $\\{2,3\\}$",
      "B. $\\{-2,2,3\\}$",
      "C. $\\{2\\}$",
      "D. $\\{-2,2,3,4\\}$",
    ],
    correctOption: 1,
    genericConcept: "分别解两个方程，再合并解集。",
    genericSteps: ["分解因式 $x^2-5x+6$。", "分解 $x^2-4$ 并求并集。"],
  },
  {
    category: "TKA",
    question:
      "已知 $n(A-B)=7$、$n(A\\cap B)=5$、$n(B-A)=9$，求 $n(A\\cup B)$。",
    options: ["A. 16", "B. 18", "C. 21", "D. 26"],
    correctOption: 2,
    genericConcept: "并集由三个互不重叠的区域组成。",
    genericSteps: ["先加 $n(A-B)$。", "再加 $n(A\\cap B)$ 和 $n(B-A)$。"],
  },
  {
    category: "UN",
    question: "在维恩图中，哪个区域表示只属于A而不属于B的元素？",
    options: [
      "A. A与B的交集",
      "B. A中位于B外的部分",
      "C. B的整个区域",
      "D. 两个集合外的区域",
    ],
    correctOption: 1,
    genericConcept: "只属于A表示 $A-B$。",
    genericSteps: ["排除同时属于B的元素。", "选择重叠区之外的A区域。"],
  },
]);

const mediumRu = createMediumQuestionSet([
  {
    category: "Практическая задача",
    question:
      "В классе 36 учеников: 23 любят математику, 20 — естественные науки, 8 любят оба предмета. Сколько учеников не любят ни один из них?",
    options: ["A. 1 ученик", "B. 3 ученика", "C. 5 учеников", "D. 7 учеников"],
    correctOption: 0,
    genericConcept: "Используйте принцип включений-исключений.",
    genericSteps: [
      "Найдите $n(M\\cup I)$.",
      "Вычтите объединение из общего числа.",
    ],
  },
  {
    category: "Практическая задача",
    question:
      "Из 40 учеников 25 любят футбол, 18 — баскетбол, 7 любят оба вида спорта. Сколько не любят ни один из них?",
    options: ["A. 3 ученика", "B. 4 ученика", "C. 5 учеников", "D. 6 учеников"],
    correctOption: 1,
    genericConcept: "Используйте принцип включений-исключений.",
    genericSteps: [
      "Сложите оба числа и вычтите пересечение.",
      "Вычтите объединение из 40.",
    ],
  },
  {
    category: "Диаграммы Венна",
    question:
      "Даны три множества: $n(A)=15$, $n(B)=12$, $n(C)=10$, $n(A\\cap B)=5$, $n(B\\cap C)=4$, $n(A\\cap C)=3$, $n(A\\cap B\\cap C)=2$. Найдите $n(A\\cup B\\cup C)$.",
    options: ["A. 25", "B. 27", "C. 29", "D. 31"],
    correctOption: 1,
    genericConcept: "Примените принцип включений-исключений для трёх множеств.",
    genericSteps: [
      "Сложите мощности всех трёх множеств.",
      "Вычтите попарные пересечения и прибавьте тройное пересечение.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Дано $S=\\{1,2,3,\\ldots,15\\}$, множество A содержит чётные числа, а B — кратные 3. Найдите $n(A\\cap B)$.",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "Пересечение состоит из кратных 6.",
    genericSteps: [
      "Перечислите чётные числа из S.",
      "Выберите общие элементы с кратными 3.",
    ],
  },
  {
    category: "UN",
    question:
      "Из 50 человек 30 любят чай, 35 любят кофе и каждый любит хотя бы один напиток. Сколько любят оба?",
    options: [
      "A. 10 человек",
      "B. 15 человек",
      "C. 20 человек",
      "D. 25 человек",
    ],
    correctOption: 1,
    genericConcept:
      "Если объединение равно S, используйте принцип включений-исключений.",
    genericSteps: [
      "Запишите $n(S)=n(T)+n(K)-n(T\\cap K)$.",
      "Найдите пересечение.",
    ],
  },
  {
    category: "Подмножества",
    question:
      "Дано $A=\\{1,2,3,4,5\\}$. Сколько подмножеств содержат ровно 3 элемента?",
    options: ["A. 8", "B. 10", "C. 12", "D. 15"],
    correctOption: 1,
    genericConcept: "Используйте число сочетаний.",
    genericSteps: ["Положите $n=5$ и $r=3$.", "Вычислите $C(5,3)$."],
  },
  {
    category: "ANBK",
    question:
      "Дано $S=\\{1,2,\\ldots,20\\}$, A — простые числа, B — чётные числа. Найдите $n(A^c\\cap B)$.",
    options: ["A. 8", "B. 9", "C. 10", "D. 11"],
    correctOption: 1,
    genericConcept: "Найдите чётные числа, не являющиеся простыми.",
    genericSteps: [
      "Посчитайте чётные числа из S.",
      "Исключите единственное чётное простое число 2.",
    ],
  },
  {
    category: "Практическая задача",
    question:
      "В опросе 100 жителей 60 имеют телевизор, 45 — холодильник, 20 имеют оба. Сколько не имеют ни того ни другого?",
    options: [
      "A. 10 человек",
      "B. 15 человек",
      "C. 20 человек",
      "D. 25 человек",
    ],
    correctOption: 1,
    genericConcept: "Найдите объединение, затем вычтите его из S.",
    genericSteps: [
      "Используйте $n(T\\cup R)=n(T)+n(R)-n(T\\cap R)$.",
      "Вычтите объединение из 100.",
    ],
  },
  {
    category: "TKA",
    question:
      "Дано $n(S)=50$, $n(A)=30$, $n(B)=25$ и $n((A\\cup B)^c)=5$. Найдите $n(A\\cap B)$.",
    options: ["A. 5", "B. 8", "C. 10", "D. 12"],
    correctOption: 2,
    genericConcept: "Сначала найдите объединение, затем пересечение.",
    genericSteps: [
      "Используйте $n(A\\cup B)=n(S)-n((A\\cup B)^c)$.",
      "Вычтите объединение из $n(A)+n(B)$.",
    ],
  },
  {
    category: "Подмножества",
    question: "Дано $A\\subseteq B$, $n(A)=3$, $n(B)=5$. Найдите $n(B-A)$.",
    options: ["A. 1", "B. 2", "C. 3", "D. 8"],
    correctOption: 1,
    genericConcept: "При $A\\subseteq B$ удалите элементы A из B.",
    genericSteps: ["Используйте $n(B-A)=n(B)-n(A)$.", "Вычислите $5-3$."],
  },
  {
    category: "UN",
    question:
      "Из 45 учащихся 7-го класса 28 участвуют в скаутской группе, 20 — в красном кресте, 8 участвуют в обеих. Сколько не участвуют ни в одной?",
    options: [
      "A. 3 ученика",
      "B. 5 учеников",
      "C. 7 учеников",
      "D. 9 учеников",
    ],
    correctOption: 1,
    genericConcept: "Найдите объединение двух групп.",
    genericSteps: [
      "Сложите 28 и 20, затем вычтите 8.",
      "Вычтите объединение из 45.",
    ],
  },
  {
    category: "Операции над множествами",
    question:
      "Даны $A=\\{1,2,3,4,5\\}$, $B=\\{4,5,6,7\\}$ и $S=\\{1,2,\\ldots,8\\}$. Найдите $(A\\cup B)^c$.",
    options: [
      "A. $\\{6,7,8\\}$",
      "B. $\\{8\\}$",
      "C. $\\{1,2,3\\}$",
      "D. $\\emptyset$",
    ],
    correctOption: 1,
    genericConcept: "Найдите элементы S вне $A\\cup B$.",
    genericSteps: ["Перечислите $A\\cup B$.", "Вычтите объединение из S."],
  },
  {
    category: "HOTS",
    question:
      "Пусть A — множество решений $x^2-5x+6=0$, а B — множество решений $x^2-4=0$. Найдите $A\\cup B$.",
    options: [
      "A. $\\{2,3\\}$",
      "B. $\\{-2,2,3\\}$",
      "C. $\\{2\\}$",
      "D. $\\{-2,2,3,4\\}$",
    ],
    correctOption: 1,
    genericConcept: "Решите оба уравнения и объедините множества решений.",
    genericSteps: [
      "Разложите $x^2-5x+6$ на множители.",
      "Разложите $x^2-4$ и найдите объединение.",
    ],
  },
  {
    category: "TKA",
    question:
      "Дано $n(A-B)=7$, $n(A\\cap B)=5$ и $n(B-A)=9$. Найдите $n(A\\cup B)$.",
    options: ["A. 16", "B. 18", "C. 21", "D. 26"],
    correctOption: 2,
    genericConcept: "Объединение состоит из трёх непересекающихся областей.",
    genericSteps: [
      "Прибавьте $n(A-B)$.",
      "Прибавьте $n(A\\cap B)$ и $n(B-A)$.",
    ],
  },
  {
    category: "UN",
    question:
      "На диаграмме Венна какая область соответствует элементам только множества A?",
    options: [
      "A. Пересечение A и B",
      "B. Часть A вне B",
      "C. Вся область B",
      "D. Область вне обоих множеств",
    ],
    correctOption: 1,
    genericConcept: "Только A означает $A-B$.",
    genericSteps: [
      "Исключите элементы, также принадлежащие B.",
      "Выберите часть A вне пересечения.",
    ],
  },
]);
export const HIMPUNAN_EASY_QUESTIONS = {
  id: easyId,
  en: easyEn,
  "ms-MY": easyMsMY,
  ja: easyJa,
  "zh-CN": easyZhCN,
  ru: easyRu,
} satisfies Record<Language, Record<number, EasyQuestionTranslation>>;

export const HIMPUNAN_MEDIUM_QUESTIONS = {
  id: easyId,
  en: mediumEn,
  "ms-MY": mediumMsMY,
  ja: mediumJa,
  "zh-CN": mediumZhCN,
  ru: mediumRu,
} satisfies Record<Language, Record<number, EasyQuestionTranslation>>;

const createAdvancedMediumQuestionSet = (
  rows: MediumQuestionRow[],
): Record<number, EasyQuestionTranslation> =>
  rows.reduce<Record<number, EasyQuestionTranslation>>(
    (questions, row, index) => {
      questions[index + 51] = {
        category: row.category,
        question: row.question,
        options: row.options,
        correctAnswer: row.options[row.correctOption],
        genericConcept: row.genericConcept,
        genericSteps: row.genericSteps,
        statements: row.statements,
      };
      return questions;
    },
    {},
  );

const advancedEn = createAdvancedMediumQuestionSet([
  {
    category: "Contextual",
    question:
      "A group of 60 students was surveyed: 35 enjoy reading, 28 enjoy drawing, and 15 enjoy both. How many enjoy drawing only?",
    options: [
      "A. 11 students",
      "B. 13 students",
      "C. 15 students",
      "D. 28 students",
    ],
    correctOption: 1,
    genericConcept: "Subtract the overlap from the total for drawing.",
    genericSteps: ["Compute $28-15$.", "The result is 13 students."],
  },
  {
    category: "ANBK",
    question:
      "Let A contain natural numbers at most 10 and B contain multiples of 3 at most 10. Find $n(A\\cap B^c)$.",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    correctOption: 2,
    genericConcept: "Take elements of A that are not multiples of 3.",
    genericSteps: ["List A and B.", "Remove B from A and count the result."],
  },
  {
    category: "Subsets",
    question: "If $P(A)$ is the power set of A and $A=\\{1,2\\}$, find $P(A)$.",
    options: [
      "A. $\\{\\emptyset,\\{1\\},\\{2\\}\\}$",
      "B. $\\{\\emptyset,\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "C. $\\{\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "D. $\\{\\emptyset,\\{1,2\\}\\}$",
    ],
    correctOption: 1,
    genericConcept: "A power set contains every subset.",
    genericSteps: [
      "List all subsets of A.",
      "Include the empty set and A itself.",
    ],
  },
  {
    category: "UN",
    question:
      "In a village, 75% have phones, 60% have motorcycles, and 45% have both. What percentage have neither?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 1,
    genericConcept: "Subtract the union from 100%.",
    genericSteps: [
      "Find $75+60-45$.",
      "Subtract the union percentage from 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Given $n(A\\cup B)=30$, $n(A)=2n(B)$, and $n(A\\cap B)=6$, find $n(B)$.",
    options: ["A. 8", "B. 10", "C. 12", "D. 14"],
    correctOption: 2,
    genericConcept: "Substitute $n(A)=2n(B)$ into inclusion-exclusion.",
    genericSteps: ["Form $30=2n(B)+n(B)-6$.", "Solve $n(B)=12$."],
  },
  {
    category: "Contextual",
    question:
      "Among 30 student report cards, 20 pass Mathematics, 18 pass Science, and 12 pass both. How many pass at least one subject?",
    options: [
      "A. 24 students",
      "B. 26 students",
      "C. 28 students",
      "D. 30 students",
    ],
    correctOption: 1,
    genericConcept: "Use the union formula.",
    genericSteps: ["Add 20 and 18.", "Subtract the overlap of 12."],
  },
  {
    category: "TKA",
    question:
      "Given $A=\\{1,2,\\ldots,10\\}$, $B=\\{2,4,6,8,10\\}$, and $C=\\{1,3,5,7,9\\}$, find $n(B\\cap C)$.",
    options: ["A. 0", "B. 1", "C. 2", "D. 5"],
    correctOption: 0,
    genericConcept: "Even and odd numbers have no common element.",
    genericSteps: ["List B and C.", "There is no shared element."],
  },
  {
    category: "Mathematical Literacy",
    question:
      "Of 120 online-community members, 80 are active in forum A, 65 in forum B, and 40 in both. What percentage are inactive in both forums?",
    options: ["A. 10.5%", "B. 12.5%", "C. 15%", "D. 17.5%"],
    correctOption: 1,
    genericConcept: "Find the outside count, then convert it to a percentage.",
    genericSteps: [
      "Find $n(A\\cup B)$.",
      "Compute $(120-n(A\\cup B))/120\\times100\\%$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Let $A=\\{x\\mid -2\\leq x\\leq5,x\\in\\mathbb Z\\}$ and $B=\\{x\\mid0<x<7,x\\in\\mathbb Z\\}$. Find $n(A\\cap B)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "Count integers satisfying both bounds.",
    genericSteps: [
      "List the interval common to A and B.",
      "Count ${1,2,3,4,5}$.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Given $n(A)=20$, $n(B)=15$, $n(A\\cap B)=8$, and $n(S)=40$, find $n((A\\cup B)^c)$.",
    options: ["A. 11", "B. 13", "C. 15", "D. 17"],
    correctOption: 1,
    genericConcept: "Subtract the union from S.",
    genericSteps: ["Find $n(A\\cup B)=20+15-8$.", "Subtract 27 from 40."],
  },
  {
    category: "Contextual",
    question:
      "In Grade 7A, 32 students bring food, 18 bring drinks, 22 bring both, and 4 bring neither. How many bring both?",
    options: [
      "A. 10 students",
      "B. 12 students",
      "C. 14 students",
      "D. 16 students",
    ],
    correctOption: 1,
    genericConcept: "Use the union found from the total and neither count.",
    genericSteps: [
      "Find $n(A\\cup B)=32-4$.",
      "Solve $n(A\\cap B)=18+22-n(A\\cup B)$.",
    ],
  },
  {
    category: "Venn Diagrams",
    question:
      "Only in A is 8, only in B is 11, $A\\cap B$ is 5, and outside both is 6. Find $n(S)$.",
    options: ["A. 24", "B. 28", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "Add all four regions of the Venn diagram.",
    genericSteps: ["Add $8+11+5+6$.", "The result is 30."],
  },
  {
    category: "Set Operations",
    question: "De Morgan's law gives $(A\\cup B)^c$ equal to ...",
    options: [
      "A. $A^c\\cup B^c$",
      "B. $A^c\\cap B^c$",
      "C. $A\\cap B$",
      "D. $A^c\\cup B$",
    ],
    correctOption: 1,
    genericConcept:
      "The complement of a union is the intersection of complements.",
    genericSteps: ["Apply De Morgan's first law.", "Choose $A^c\\cap B^c$."],
  },
  {
    category: "Mathematical Literacy",
    question:
      "A school of 200 students has 120 in sports, 80 in arts, and 40 in both. What percentage participate in neither?",
    options: ["A. 15%", "B. 20%", "C. 25%", "D. 30%"],
    correctOption: 1,
    genericConcept:
      "Subtract the union from the total, then convert to percentage.",
    genericSteps: [
      "Find $n(O\\cup S)=120+80-40$.",
      "Compute $40/200\\times100\\%$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "If A is the set of natural numbers $x$ with $x^2<50$, find $n(A)$.",
    options: ["A. 6", "B. 7", "C. 8", "D. 9"],
    correctOption: 1,
    genericConcept: "Check natural numbers whose squares are less than 50.",
    genericSteps: ["List $1^2$ through $7^2$.", "Exclude 8 and greater."],
  },
  {
    category: "Contextual",
    question:
      "Of 80 students, 45 speak English, 38 speak Mandarin, and 15 speak neither. How many speak both?",
    options: [
      "A. 12 students",
      "B. 15 students",
      "C. 18 students",
      "D. 20 students",
    ],
    correctOption: 2,
    genericConcept: "The union has $80-15$ members.",
    genericSteps: ["Find $n(I\\cup M)=65$.", "Compute $45+38-65$."],
  },
  {
    category: "TKA",
    question: "If $A\\cap B=A$, then ...",
    options: [
      "A. $A=B$",
      "B. $A\\subseteq B$",
      "C. $B\\subseteq A$",
      "D. A and B are disjoint",
    ],
    correctOption: 1,
    genericConcept: "Every element of A is also in B.",
    genericSteps: ["Interpret $A\\cap B=A$.", "Conclude $A\\subseteq B$."],
  },
  {
    category: "UN",
    question:
      "Given $S=\\{1,2,\\ldots,10\\}$, $A=\\{1,3,5,7,9\\}$, and $B=\\{2,4,6,8,10\\}$, find $A\\cap B^c$.",
    options: [
      "A. $\\emptyset$",
      "B. $\\{1,3,5,7,9\\}$",
      "C. $\\{2,4,6,8,10\\}$",
      "D. $S$",
    ],
    correctOption: 1,
    genericConcept: "The complement of B in S is the odd-number set.",
    genericSteps: ["List $B^c$.", "Intersect it with A."],
  },
  {
    category: "Contextual",
    question:
      "In District 05, 40 households were surveyed: 24 subscribe to newspapers, 18 to magazines, and 8 to both. How many subscribe to neither?",
    options: [
      "A. 4 households",
      "B. 6 households",
      "C. 8 households",
      "D. 10 households",
    ],
    correctOption: 1,
    genericConcept: "Subtract the union of subscribers from 40.",
    genericSteps: ["Find $24+18-8$.", "Subtract 34 from 40."],
  },
  {
    category: "ANBK",
    question:
      "If $n(A)=p$, $n(B)=q$, $n(A\\cap B)=r$, and $n(S)=s$, find $n((A\\cup B)^c)$.",
    options: ["A. $s-p-q$", "B. $s-p-q+r$", "C. $p+q-r-s$", "D. $s-p-q-r$"],
    correctOption: 1,
    genericConcept: "Use $n(S)-n(A\\cup B)$.",
    genericSteps: ["Find $n(A\\cup B)=p+q-r$.", "Subtract it from s."],
  },
  {
    category: "Mathematical Literacy",
    question:
      "A library recorded 500 visitors: 300 borrowed fiction, 250 borrowed nonfiction, and 120 borrowed both. How many borrowed at least one type?",
    options: ["A. 400", "B. 420", "C. 430", "D. 450"],
    correctOption: 2,
    genericConcept: "Use the union formula.",
    genericSteps: ["Add 300 and 250.", "Subtract the overlap of 120."],
  },
  {
    category: "ANBK MCMA",
    question:
      "Given $A=\\{1,2,3,4,5\\}$, $B=\\{3,4,5,6,7\\}$, and $S=\\{1,2,\\ldots,8\\}$, which statements are TRUE?",
    options: [
      "A. (1) and (2) only",
      "B. (1), (2), and (3)",
      "C. (2) and (4) only",
      "D. (1), (2), (3), and (4)",
    ],
    correctOption: 3,
    genericConcept: "Verify each set operation.",
    genericSteps: [
      "Check intersections and unions.",
      "Check complements and outside counts.",
    ],
    statements: [
      { text: "$n(A\\cap B)=3$", isCorrect: true },
      { text: "$A\\cup B=\\{1,2,3,4,5,6,7\\}$", isCorrect: true },
      { text: "$A^c=\\{6,7,8\\}$", isCorrect: true },
      { text: "$n((A\\cup B)^c)=1$", isCorrect: true },
    ],
  },
  {
    category: "Contextual MCMA",
    question:
      "Of 50 students, 30 like Science, 25 like Mathematics, and 10 like both. Which statements are TRUE?",
    options: [
      "A. (1) and (3) only",
      "B. (1), (2), and (3)",
      "C. (2), (3), and (4)",
      "D. (1), (2), (3), and (4)",
    ],
    correctOption: 3,
    genericConcept: "Verify each region of the Venn diagram.",
    genericSteps: [
      "Subtract the overlap for each only region.",
      "Subtract the union from 50.",
    ],
    statements: [
      { text: "Only Science $=20$", isCorrect: true },
      { text: "Only Mathematics $=15$", isCorrect: true },
      { text: "Both $=10$", isCorrect: true },
      { text: "Neither $=5$", isCorrect: true },
    ],
  },
  {
    category: "True/False",
    question: "Determine whether each statement about sets is True or False.",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "Use basic set properties.",
    genericSteps: [
      "Check subset properties.",
      "Check equal sets and De Morgan's law.",
    ],
    statements: [
      { text: "The empty set is a subset of every set.", isCorrect: true },
      { text: "If $A=B$, then $n(A)=n(B)$.", isCorrect: true },
      { text: "$(A\\cap B)^c=A^c\\cup B^c$.", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "If $A-B=\\{1,4\\}$, $A\\cap B=\\{2,3\\}$, and $B-A=\\{5,6,7\\}$, find $n(A\\cup B)$ and $n(B)$.",
    options: ["A. 7 and 5", "B. 8 and 5", "C. 7 and 4", "D. 8 and 4"],
    correctOption: 0,
    genericConcept: "Add the three disjoint regions, then count B.",
    genericSteps: ["Compute $2+2+3=7$.", "Compute $n(B)=3+2=5$."],
  },
]);

const advancedMsMY = createAdvancedMediumQuestionSet([
  {
    category: "Kontekstual",
    question:
      "Kumpulan 60 pelajar ditinjau: 35 suka membaca, 28 suka melukis, dan 15 suka kedua-duanya. Berapa hanya suka melukis?",
    options: [
      "A. 11 pelajar",
      "B. 13 pelajar",
      "C. 15 pelajar",
      "D. 28 pelajar",
    ],
    correctOption: 1,
    genericConcept: "Tolakkan pertindihan daripada jumlah melukis.",
    genericSteps: ["Hitung $28-15$.", "Jawapannya ialah 13 pelajar."],
  },
  {
    category: "ANBK",
    question:
      "Biarkan A ialah nombor asli tidak melebihi 10 dan B ialah gandaan 3 tidak melebihi 10. Cari $n(A\\cap B^c)$.",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    correctOption: 2,
    genericConcept: "Ambil unsur A yang bukan gandaan 3.",
    genericSteps: [
      "Senaraikan A dan B.",
      "Buang B daripada A dan kira hasilnya.",
    ],
  },
  {
    category: "Subset",
    question: "Jika $P(A)$ ialah set kuasa A dan $A=\\{1,2\\}$, cari $P(A)$.",
    options: [
      "A. $\\{\\emptyset,\\{1\\},\\{2\\}\\}$",
      "B. $\\{\\emptyset,\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "C. $\\{\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "D. $\\{\\emptyset,\\{1,2\\}\\}$",
    ],
    correctOption: 1,
    genericConcept: "Set kuasa mengandungi semua subset.",
    genericSteps: [
      "Senaraikan semua subset A.",
      "Masukkan set kosong dan A itu sendiri.",
    ],
  },
  {
    category: "UN",
    question:
      "Di sebuah kampung, 75% memiliki telefon, 60% memiliki motosikal, dan 45% memiliki kedua-duanya. Berapa peratus tidak memiliki kedua-duanya?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 1,
    genericConcept: "Tolakkan kesatuan daripada 100%.",
    genericSteps: [
      "Cari $75+60-45$.",
      "Tolakkan peratusan kesatuan daripada 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Diberi $n(A\\cup B)=30$, $n(A)=2n(B)$, dan $n(A\\cap B)=6$, cari $n(B)$.",
    options: ["A. 8", "B. 10", "C. 12", "D. 14"],
    correctOption: 2,
    genericConcept: "Gantikan $n(A)=2n(B)$ dalam inklusi-eksklusi.",
    genericSteps: ["Bentukkan $30=2n(B)+n(B)-6$.", "Selesaikan $n(B)=12$."],
  },
  {
    category: "Kontekstual",
    question:
      "Daripada 30 rekod pelajar, 20 lulus Matematik, 18 lulus Sains, dan 12 lulus kedua-duanya. Berapa yang lulus sekurang-kurangnya satu mata pelajaran?",
    options: [
      "A. 24 pelajar",
      "B. 26 pelajar",
      "C. 28 pelajar",
      "D. 30 pelajar",
    ],
    correctOption: 1,
    genericConcept: "Gunakan rumus kesatuan.",
    genericSteps: ["Tambah 20 dan 18.", "Tolakkan pertindihan sebanyak 12."],
  },
  {
    category: "TKA",
    question:
      "Diberi $A=\\{1,2,\\ldots,10\\}$, $B=\\{2,4,6,8,10\\}$, dan $C=\\{1,3,5,7,9\\}$, cari $n(B\\cap C)$.",
    options: ["A. 0", "B. 1", "C. 2", "D. 5"],
    correctOption: 0,
    genericConcept: "Nombor genap dan ganjil tidak mempunyai unsur sepunya.",
    genericSteps: ["Senaraikan B dan C.", "Tiada unsur yang sepunya."],
  },
  {
    category: "Literasi Matematik",
    question:
      "Daripada 120 ahli komuniti dalam talian, 80 aktif di forum A, 65 di forum B, dan 40 aktif di kedua-duanya. Berapa peratus tidak aktif di mana-mana forum?",
    options: ["A. 10.5%", "B. 12.5%", "C. 15%", "D. 17.5%"],
    correctOption: 1,
    genericConcept: "Cari bilangan di luar, kemudian tukarkan kepada peratus.",
    genericSteps: [
      "Cari $n(A\\cup B)$.",
      "Kira $(120-n(A\\cup B))/120\\times100\\%$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Biarkan $A=\\{x\\mid-2\\leq x\\leq5,x\\in\\mathbb Z\\}$ dan $B=\\{x\\mid0<x<7,x\\in\\mathbb Z\\}$. Cari $n(A\\cap B)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "Kira integer yang memenuhi kedua-dua sempadan.",
    genericSteps: ["Senaraikan selang sepunya.", "Kira $\{1,2,3,4,5\}$."],
  },
  {
    category: "ANBK",
    question:
      "Diberi $n(A)=20$, $n(B)=15$, $n(A\\cap B)=8$, dan $n(S)=40$, cari $n((A\\cup B)^c)$.",
    options: ["A. 11", "B. 13", "C. 15", "D. 17"],
    correctOption: 1,
    genericConcept: "Tolakkan kesatuan daripada S.",
    genericSteps: ["Cari $n(A\\cup B)=20+15-8$.", "Tolakkan 27 daripada 40."],
  },
  {
    category: "Kontekstual",
    question:
      "Dalam kelas 7A, 32 pelajar membawa bekal, 18 membawa minuman, 22 membawa kedua-duanya, dan 4 tidak membawa kedua-duanya. Berapa membawa kedua-duanya?",
    options: [
      "A. 10 pelajar",
      "B. 12 pelajar",
      "C. 14 pelajar",
      "D. 16 pelajar",
    ],
    correctOption: 1,
    genericConcept:
      "Gunakan kesatuan yang diperoleh daripada jumlah dan bilangan tidak membawa.",
    genericSteps: [
      "Cari $n(A\\cup B)=32-4$.",
      "Selesaikan $n(A\\cap B)=18+22-n(A\\cup B)$.",
    ],
  },
  {
    category: "Rajah Venn",
    question:
      "Hanya dalam A = 8, hanya dalam B = 11, $A\\cap B=5$, dan di luar kedua-duanya = 6. Cari $n(S)$.",
    options: ["A. 24", "B. 28", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "Tambah semua empat kawasan rajah Venn.",
    genericSteps: ["Tambah $8+11+5+6$.", "Jawapannya ialah 30."],
  },
  {
    category: "Operasi Set",
    question: "Hukum De Morgan memberi $(A\\cup B)^c$ sama dengan ...",
    options: [
      "A. $A^c\\cup B^c$",
      "B. $A^c\\cap B^c$",
      "C. $A\\cap B$",
      "D. $A^c\\cup B$",
    ],
    correctOption: 1,
    genericConcept: "Pelengkap kesatuan ialah persilangan pelengkap.",
    genericSteps: ["Gunakan hukum De Morgan pertama.", "Pilih $A^c\\cap B^c$."],
  },
  {
    category: "Literasi Matematik",
    question:
      "Sekolah dengan 200 pelajar mempunyai 120 menyertai sukan, 80 seni, dan 40 menyertai kedua-duanya. Berapa peratus tidak menyertai mana-mana?",
    options: ["A. 15%", "B. 20%", "C. 25%", "D. 30%"],
    correctOption: 1,
    genericConcept:
      "Tolakkan kesatuan daripada jumlah, kemudian tukarkan kepada peratus.",
    genericSteps: [
      "Cari $n(O\\cup S)=120+80-40$.",
      "Kira $40/200\\times100\\%$.",
    ],
  },
  {
    category: "HOTS",
    question: "Jika A ialah set nombor asli $x$ dengan $x^2<50$, cari $n(A)$.",
    options: ["A. 6", "B. 7", "C. 8", "D. 9"],
    correctOption: 1,
    genericConcept: "Semak nombor asli yang kuasa duanya kurang daripada 50.",
    genericSteps: [
      "Senaraikan $1^2$ hingga $7^2$.",
      "Kecualikan 8 dan seterusnya.",
    ],
  },
  {
    category: "Kontekstual",
    question:
      "Daripada 80 mahasiswa, 45 boleh berbahasa Inggeris, 38 boleh berbahasa Mandarin, dan 15 tidak boleh kedua-duanya. Berapa boleh kedua-duanya?",
    options: [
      "A. 12 mahasiswa",
      "B. 15 mahasiswa",
      "C. 18 mahasiswa",
      "D. 20 mahasiswa",
    ],
    correctOption: 2,
    genericConcept: "Kesatuan mempunyai $80-15$ unsur.",
    genericSteps: ["Cari $n(I\\cup M)=65$.", "Hitung $45+38-65$."],
  },
  {
    category: "TKA",
    question: "Jika $A\\cap B=A$, maka ...",
    options: [
      "A. $A=B$",
      "B. $A\\subseteq B$",
      "C. $B\\subseteq A$",
      "D. A dan B saling asing",
    ],
    correctOption: 1,
    genericConcept: "Setiap unsur A juga unsur B.",
    genericSteps: ["Tafsirkan $A\\cap B=A$.", "Kesimpulannya $A\\subseteq B$."],
  },
  {
    category: "UN",
    question:
      "Diberi $S=\\{1,2,\\ldots,10\\}$, $A=\\{1,3,5,7,9\\}$, dan $B=\\{2,4,6,8,10\\}$, cari $A\\cap B^c$.",
    options: [
      "A. $\\emptyset$",
      "B. $\\{1,3,5,7,9\\}$",
      "C. $\\{2,4,6,8,10\\}$",
      "D. $S$",
    ],
    correctOption: 1,
    genericConcept: "Pelengkap B dalam S ialah set nombor ganjil.",
    genericSteps: ["Senaraikan $B^c$.", "Persilangkan dengan A."],
  },
  {
    category: "Kontekstual",
    question:
      "Di Kawasan 05, 40 keluarga ditinjau: 24 melanggan akhbar, 18 majalah, dan 8 kedua-duanya. Berapa tidak melanggan kedua-duanya?",
    options: [
      "A. 4 keluarga",
      "B. 6 keluarga",
      "C. 8 keluarga",
      "D. 10 keluarga",
    ],
    correctOption: 1,
    genericConcept: "Tolakkan kesatuan pelanggan daripada 40.",
    genericSteps: ["Cari $24+18-8$.", "Tolakkan 34 daripada 40."],
  },
  {
    category: "ANBK",
    question:
      "Jika $n(A)=p$, $n(B)=q$, $n(A\\cap B)=r$, dan $n(S)=s$, cari $n((A\\cup B)^c)$.",
    options: ["A. $s-p-q$", "B. $s-p-q+r$", "C. $p+q-r-s$", "D. $s-p-q-r$"],
    correctOption: 1,
    genericConcept: "Gunakan $n(S)-n(A\\cup B)$.",
    genericSteps: ["Cari $n(A\\cup B)=p+q-r$.", "Tolakkan daripada s."],
  },
  {
    category: "Literasi Matematik",
    question:
      "Perpustakaan merekod 500 pelawat: 300 meminjam fiksyen, 250 bukan fiksyen, dan 120 kedua-duanya. Berapa meminjam sekurang-kurangnya satu jenis?",
    options: ["A. 400", "B. 420", "C. 430", "D. 450"],
    correctOption: 2,
    genericConcept: "Gunakan rumus kesatuan.",
    genericSteps: ["Tambah 300 dan 250.", "Tolakkan pertindihan 120."],
  },
  {
    category: "ANBK MCMA",
    question:
      "Diberi $A=\\{1,2,3,4,5\\}$, $B=\\{3,4,5,6,7\\}$, dan $S=\\{1,2,\\ldots,8\\}$, pernyataan yang manakah BENAR?",
    options: [
      "A. (1) dan (2) sahaja",
      "B. (1), (2), dan (3)",
      "C. (2) dan (4) sahaja",
      "D. (1), (2), (3), dan (4)",
    ],
    correctOption: 3,
    genericConcept: "Semak setiap operasi set.",
    genericSteps: [
      "Semak persilangan dan kesatuan.",
      "Semak pelengkap dan kawasan luar.",
    ],
    statements: [
      { text: "$n(A\\cap B)=3$", isCorrect: true },
      { text: "$A\\cup B=\\{1,2,3,4,5,6,7\\}$", isCorrect: true },
      { text: "$A^c=\\{6,7,8\\}$", isCorrect: true },
      { text: "$n((A\\cup B)^c)=1$", isCorrect: true },
    ],
  },
  {
    category: "MCMA Kontekstual",
    question:
      "Daripada 50 pelajar, 30 suka Sains, 25 suka Matematik, dan 10 suka kedua-duanya. Pernyataan manakah BENAR?",
    options: [
      "A. (1) dan (3) sahaja",
      "B. (1), (2), dan (3)",
      "C. (2), (3), dan (4)",
      "D. (1), (2), (3), dan (4)",
    ],
    correctOption: 3,
    genericConcept: "Semak setiap kawasan rajah Venn.",
    genericSteps: [
      "Buang pertindihan bagi kawasan hanya satu.",
      "Tolakkan kesatuan daripada 50.",
    ],
    statements: [
      { text: "Hanya Sains $=20$", isCorrect: true },
      { text: "Hanya Matematik $=15$", isCorrect: true },
      { text: "Kedua-duanya $=10$", isCorrect: true },
      { text: "Tiada kedua-duanya $=5$", isCorrect: true },
    ],
  },
  {
    category: "Benar/Salah",
    question:
      "Tentukan sama ada setiap pernyataan tentang set adalah Benar atau Salah.",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "Gunakan sifat asas set.",
    genericSteps: [
      "Semak sifat subset.",
      "Semak set sama dan hukum De Morgan.",
    ],
    statements: [
      { text: "Set kosong ialah subset bagi setiap set.", isCorrect: true },
      { text: "Jika $A=B$, maka $n(A)=n(B)$.", isCorrect: true },
      { text: "$(A\\cap B)^c=A^c\\cup B^c$.", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "Jika $A-B=\\{1,4\\}$, $A\\cap B=\\{2,3\\}$, dan $B-A=\\{5,6,7\\}$, cari $n(A\\cup B)$ dan $n(B)$.",
    options: ["A. 7 dan 5", "B. 8 dan 5", "C. 7 dan 4", "D. 8 dan 4"],
    correctOption: 0,
    genericConcept: "Tambah tiga kawasan berasingan, kemudian kira B.",
    genericSteps: ["Kira $2+2+3=7$.", "Kira $n(B)=3+2=5$."],
  },
]);

const advancedJa = createAdvancedMediumQuestionSet([
  {
    category: "文章題",
    question:
      "60人の生徒を調査したところ、35人が読書、28人が絵、15人が両方好きです。絵だけが好きな人は何人ですか？",
    options: ["A. 11人", "B. 13人", "C. 15人", "D. 28人"],
    correctOption: 1,
    genericConcept: "絵が好きな人数から両方好きな人数を引きます。",
    genericSteps: ["$28-15$ を計算します。", "結果は13人です。"],
  },
  {
    category: "ANBK",
    question:
      "Aを10以下の自然数、Bを10以下の3の倍数とします。$n(A\\cap B^c)$ を求めなさい。",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    correctOption: 2,
    genericConcept: "Aの要素から3の倍数を除きます。",
    genericSteps: ["AとBを列挙します。", "AからBを除いて数えます。"],
  },
  {
    category: "部分集合",
    question:
      "$P(A)$ をAのべき集合、$A=\\{1,2\\}$ とします。$P(A)$ はどれですか？",
    options: [
      "A. $\\{\\emptyset,\\{1\\},\\{2\\}\\}$",
      "B. $\\{\\emptyset,\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "C. $\\{\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "D. $\\{\\emptyset,\\{1,2\\}\\}$",
    ],
    correctOption: 1,
    genericConcept: "べき集合にはすべての部分集合を入れます。",
    genericSteps: ["Aの部分集合を列挙します。", "空集合とA自身を含めます。"],
  },
  {
    category: "UN",
    question:
      "ある村で75%が携帯電話、60%がバイク、45%が両方を持っています。どちらも持たない人は何パーセントですか？",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 1,
    genericConcept: "和集合を100%から引きます。",
    genericSteps: [
      "$75+60-45$ を求めます。",
      "和集合の割合を100%から引きます。",
    ],
  },
  {
    category: "HOTS",
    question:
      "$n(A\\cup B)=30$、$n(A)=2n(B)$、$n(A\\cap B)=6$ のとき、$n(B)$ を求めなさい。",
    options: ["A. 8", "B. 10", "C. 12", "D. 14"],
    correctOption: 2,
    genericConcept: "$n(A)=2n(B)$ を包除原理に代入します。",
    genericSteps: ["$30=2n(B)+n(B)-6$ とします。", "$n(B)=12$ を解きます。"],
  },
  {
    category: "文章題",
    question:
      "30人の成績データで、20人が数学、18人が理科、12人が両方に合格しています。少なくとも一方に合格した人は何人ですか？",
    options: ["A. 24人", "B. 26人", "C. 28人", "D. 30人"],
    correctOption: 1,
    genericConcept: "和集合の公式を使います。",
    genericSteps: ["20と18を足します。", "重なりの12を引きます。"],
  },
  {
    category: "TKA",
    question:
      "$A=\\{1,2,\\ldots,10\\}$、$B=\\{2,4,6,8,10\\}$、$C=\\{1,3,5,7,9\\}$ のとき、$n(B\\cap C)$ を求めなさい。",
    options: ["A. 0", "B. 1", "C. 2", "D. 5"],
    correctOption: 0,
    genericConcept: "偶数と奇数に共通する要素はありません。",
    genericSteps: ["BとCを列挙します。", "共通要素はありません。"],
  },
  {
    category: "数学的リテラシー",
    question:
      "120人のオンラインコミュニティ会員で、Aフォーラムが80人、Bフォーラムが65人、両方が40人です。どちらも活動していない割合は？",
    options: ["A. 10.5%", "B. 12.5%", "C. 15%", "D. 17.5%"],
    correctOption: 1,
    genericConcept: "外側の人数を求め、パーセントにします。",
    genericSteps: [
      "$n(A\\cup B)$ を求めます。",
      "$(120-n(A\\cup B))/120\\times100\\%$ を計算します。",
    ],
  },
  {
    category: "HOTS",
    question:
      "$A=\\{x\\mid-2\\leq x\\leq5,x\\in\\mathbb Z\\}$、$B=\\{x\\mid0<x<7,x\\in\\mathbb Z\\}$ のとき、$n(A\\cap B)$ を求めなさい。",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "両方の範囲を満たす整数を数えます。",
    genericSteps: [
      "共通する範囲を列挙します。",
      "$\\{1,2,3,4,5\\}$ を数えます。",
    ],
  },
  {
    category: "ANBK",
    question:
      "$n(A)=20$、$n(B)=15$、$n(A\\cap B)=8$、$n(S)=40$ のとき、$n((A\\cup B)^c)$ を求めなさい。",
    options: ["A. 11", "B. 13", "C. 15", "D. 17"],
    correctOption: 1,
    genericConcept: "Sから和集合を引きます。",
    genericSteps: [
      "$n(A\\cup B)=20+15-8$ を求めます。",
      "40から27を引きます。",
    ],
  },
  {
    category: "文章題",
    question:
      "クラス7Aでは32人が弁当、18人が飲み物、22人が両方、4人がどちらも持っていません。両方持っている人は何人ですか？",
    options: ["A. 10人", "B. 12人", "C. 14人", "D. 16人"],
    correctOption: 1,
    genericConcept: "全体とどちらも持たない人数から和集合を求めます。",
    genericSteps: [
      "$n(A\\cup B)=32-4$ を求めます。",
      "$n(A\\cap B)=18+22-n(A\\cup B)$ を解きます。",
    ],
  },
  {
    category: "ベン図",
    question:
      "Aだけが8、Bだけが11、$A\\cap B$が5、両方の外側が6のとき、$n(S)$ を求めなさい。",
    options: ["A. 24", "B. 28", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "ベン図の4つの領域をすべて足します。",
    genericSteps: ["$8+11+5+6$ を足します。", "結果は30です。"],
  },
  {
    category: "集合の演算",
    question: "ド・モルガンの法則より、$(A\\cup B)^c$ は次のどれですか？",
    options: [
      "A. $A^c\\cup B^c$",
      "B. $A^c\\cap B^c$",
      "C. $A\\cap B$",
      "D. $A^c\\cup B$",
    ],
    correctOption: 1,
    genericConcept: "和集合の補集合は補集合の共通部分です。",
    genericSteps: [
      "ド・モルガンの第1法則を使います。",
      "$A^c\\cap B^c$ を選びます。",
    ],
  },
  {
    category: "数学的リテラシー",
    question:
      "200人の学校で、スポーツ120人、芸術80人、両方40人です。どちらにも参加しない割合は？",
    options: ["A. 15%", "B. 20%", "C. 25%", "D. 30%"],
    correctOption: 1,
    genericConcept: "和集合を全体から引き、割合にします。",
    genericSteps: [
      "$n(O\\cup S)=120+80-40$ を求めます。",
      "$40/200\\times100\\%$ を計算します。",
    ],
  },
  {
    category: "HOTS",
    question: "Aを$x^2<50$を満たす自然数の集合とします。$n(A)$ を求めなさい。",
    options: ["A. 6", "B. 7", "C. 8", "D. 9"],
    correctOption: 1,
    genericConcept: "2乗が50未満になる自然数を確認します。",
    genericSteps: ["$1^2$から$7^2$までを列挙します。", "8以上を除きます。"],
  },
  {
    category: "文章題",
    question:
      "80人の学生で、英語が45人、中国語が38人、両方ともできない人が15人です。両方できる人は何人ですか？",
    options: ["A. 12人", "B. 15人", "C. 18人", "D. 20人"],
    correctOption: 2,
    genericConcept: "和集合は$80-15$です。",
    genericSteps: [
      "$n(I\\cup M)=65$ を求めます。",
      "$45+38-65$ を計算します。",
    ],
  },
  {
    category: "TKA",
    question: "$A\\cap B=A$ のとき、次のどれですか？",
    options: [
      "A. $A=B$",
      "B. $A\\subseteq B$",
      "C. $B\\subseteq A$",
      "D. AとBは互いに素",
    ],
    correctOption: 1,
    genericConcept: "Aのすべての要素はBにも属します。",
    genericSteps: [
      "$A\\cap B=A$ の意味を確認します。",
      "$A\\subseteq B$ と結論します。",
    ],
  },
  {
    category: "UN",
    question:
      "$S=\\{1,2,\\ldots,10\\}$、$A=\\{1,3,5,7,9\\}$、$B=\\{2,4,6,8,10\\}$ のとき、$A\\cap B^c$ を求めなさい。",
    options: [
      "A. $\\emptyset$",
      "B. $\\{1,3,5,7,9\\}$",
      "C. $\\{2,4,6,8,10\\}$",
      "D. $S$",
    ],
    correctOption: 1,
    genericConcept: "SにおけるBの補集合は奇数の集合です。",
    genericSteps: ["$B^c$ を列挙します。", "Aとの共通部分を求めます。"],
  },
  {
    category: "文章題",
    question:
      "第5地区で40世帯を調査し、新聞24世帯、雑誌18世帯、両方8世帯です。どちらも購読しない世帯は何世帯ですか？",
    options: ["A. 4世帯", "B. 6世帯", "C. 8世帯", "D. 10世帯"],
    correctOption: 1,
    genericConcept: "購読者の和集合を40から引きます。",
    genericSteps: ["$24+18-8$ を求めます。", "34を40から引きます。"],
  },
  {
    category: "ANBK",
    question:
      "$n(A)=p$、$n(B)=q$、$n(A\\cap B)=r$、$n(S)=s$ のとき、$n((A\\cup B)^c)$ を求めなさい。",
    options: ["A. $s-p-q$", "B. $s-p-q+r$", "C. $p+q-r-s$", "D. $s-p-q-r$"],
    correctOption: 1,
    genericConcept: "$n(S)-n(A\\cup B)$ を使います。",
    genericSteps: ["$n(A\\cup B)=p+q-r$ を求めます。", "それをsから引きます。"],
  },
  {
    category: "数学的リテラシー",
    question:
      "図書館の500人の利用者で、フィクション300冊、ノンフィクション250冊、両方120冊を借りました。少なくとも一方を借りた人は何人ですか？",
    options: ["A. 400人", "B. 420人", "C. 430人", "D. 450人"],
    correctOption: 2,
    genericConcept: "和集合の公式を使います。",
    genericSteps: ["300と250を足します。", "重なりの120を引きます。"],
  },
  {
    category: "ANBK MCMA",
    question:
      "$A=\\{1,2,3,4,5\\}$、$B=\\{3,4,5,6,7\\}$、$S=\\{1,2,\\ldots,8\\}$ のとき、正しい記述はどれですか？",
    options: [
      "A. (1)と(2)だけ",
      "B. (1),(2),(3)",
      "C. (2)と(4)だけ",
      "D. (1),(2),(3),(4)",
    ],
    correctOption: 3,
    genericConcept: "各集合演算を確認します。",
    genericSteps: [
      "共通部分と和集合を確認します。",
      "補集合と外側を確認します。",
    ],
    statements: [
      { text: "$n(A\\cap B)=3$", isCorrect: true },
      { text: "$A\\cup B=\\{1,2,3,4,5,6,7\\}$", isCorrect: true },
      { text: "$A^c=\\{6,7,8\\}$", isCorrect: true },
      { text: "$n((A\\cup B)^c)=1$", isCorrect: true },
    ],
  },
  {
    category: "文章題MCMA",
    question:
      "50人の生徒で、理科30人、数学25人、両方10人です。正しい記述はどれですか？",
    options: [
      "A. (1)と(3)だけ",
      "B. (1),(2),(3)",
      "C. (2),(3),(4)",
      "D. (1),(2),(3),(4)",
    ],
    correctOption: 3,
    genericConcept: "ベン図の各領域を確認します。",
    genericSteps: [
      "片方だけの領域から重なりを引きます。",
      "和集合を50から引きます。",
    ],
    statements: [
      { text: "理科だけ $=20$", isCorrect: true },
      { text: "数学だけ $=15$", isCorrect: true },
      { text: "両方 $=10$", isCorrect: true },
      { text: "どちらも好きでない $=5$", isCorrect: true },
    ],
  },
  {
    category: "正誤",
    question: "集合に関する各記述が正しいか誤りかを判定しなさい。",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "集合の基本的な性質を使います。",
    genericSteps: [
      "部分集合の性質を確認します。",
      "等しい集合とド・モルガンの法則を確認します。",
    ],
    statements: [
      { text: "空集合はすべての集合の部分集合です。", isCorrect: true },
      { text: "$A=B$ならば$n(A)=n(B)$です。", isCorrect: true },
      { text: "$(A\\cap B)^c=A^c\\cup B^c$です。", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "$A-B=\\{1,4\\}$、$A\\cap B=\\{2,3\\}$、$B-A=\\{5,6,7\\}$ のとき、$n(A\\cup B)$ と $n(B)$ を求めなさい。",
    options: ["A. 7と5", "B. 8と5", "C. 7と4", "D. 8と4"],
    correctOption: 0,
    genericConcept: "重ならない3つの領域を足し、続いてBを数えます。",
    genericSteps: ["$2+2+3=7$ を計算します。", "$n(B)=3+2=5$ を計算します。"],
  },
]);

const advancedZhCN = createAdvancedMediumQuestionSet([
  {
    category: "情境题",
    question:
      "调查了60名学生：35人喜欢阅读，28人喜欢绘画，15人两者都喜欢。只有绘画的人有多少？",
    options: ["A. 11人", "B. 13人", "C. 15人", "D. 28人"],
    correctOption: 1,
    genericConcept: "从喜欢绘画的人数中减去重叠人数。",
    genericSteps: ["计算 $28-15$。", "结果是13人。"],
  },
  {
    category: "ANBK",
    question:
      "设A是不超过10的自然数集合，B是不超过10的3的倍数集合，求 $n(A\\cap B^c)$。",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    correctOption: 2,
    genericConcept: "取A中不是3的倍数的元素。",
    genericSteps: ["列出A和B。", "从A中去掉B并计数。"],
  },
  {
    category: "子集",
    question: "若 $P(A)$ 是A的幂集，且 $A=\\{1,2\\}$，求 $P(A)$。",
    options: [
      "A. $\\{\\emptyset,\\{1\\},\\{2\\}\\}$",
      "B. $\\{\\emptyset,\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "C. $\\{\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "D. $\\{\\emptyset,\\{1,2\\}\\}$",
    ],
    correctOption: 1,
    genericConcept: "幂集包含所有子集。",
    genericSteps: ["列出A的所有子集。", "包括空集和A本身。"],
  },
  {
    category: "UN",
    question:
      "某村有75%的人有手机，60%有摩托车，45%两者都有。两者都没有的百分比是多少？",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 1,
    genericConcept: "用100%减去并集。",
    genericSteps: ["求 $75+60-45$。", "用100%减去并集百分比。"],
  },
  {
    category: "HOTS",
    question:
      "已知 $n(A\\cup B)=30$、$n(A)=2n(B)$、$n(A\\cap B)=6$，求 $n(B)$。",
    options: ["A. 8", "B. 10", "C. 12", "D. 14"],
    correctOption: 2,
    genericConcept: "将 $n(A)=2n(B)$代入容斥公式。",
    genericSteps: ["写成 $30=2n(B)+n(B)-6$。", "解得 $n(B)=12$。"],
  },
  {
    category: "情境题",
    question:
      "30份学生成绩中，20人数学及格，18人科学及格，12人两科都及格。至少有一科及格的有多少人？",
    options: ["A. 24人", "B. 26人", "C. 28人", "D. 30人"],
    correctOption: 1,
    genericConcept: "使用并集公式。",
    genericSteps: ["20加18。", "减去重叠的12。"],
  },
  {
    category: "TKA",
    question:
      "已知 $A=\\{1,2,\\ldots,10\\}$、$B=\\{2,4,6,8,10\\}$、$C=\\{1,3,5,7,9\\}$，求 $n(B\\cap C)$。",
    options: ["A. 0", "B. 1", "C. 2", "D. 5"],
    correctOption: 0,
    genericConcept: "偶数与奇数没有公共元素。",
    genericSteps: ["列出B和C。", "没有任何公共元素。"],
  },
  {
    category: "数学素养",
    question:
      "120名在线社区成员中，80人在论坛A活跃，65人在论坛B活跃，40人两者都活跃。两个论坛都不活跃的比例是多少？",
    options: ["A. 10.5%", "B. 12.5%", "C. 15%", "D. 17.5%"],
    correctOption: 1,
    genericConcept: "先求外部人数，再换算为百分比。",
    genericSteps: [
      "求 $n(A\\cup B)$。",
      "计算 $(120-n(A\\cup B))/120\\times100\\%$。",
    ],
  },
  {
    category: "HOTS",
    question:
      "设 $A=\\{x\\mid-2\\leq x\\leq5,x\\in\\mathbb Z\\}$、$B=\\{x\\mid0<x<7,x\\in\\mathbb Z\\}$，求 $n(A\\cap B)$。",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "统计同时满足两个区间的整数。",
    genericSteps: ["列出公共区间。", "计数 $\{1,2,3,4,5\}$。"],
  },
  {
    category: "ANBK",
    question:
      "已知 $n(A)=20$、$n(B)=15$、$n(A\\cap B)=8$、$n(S)=40$，求 $n((A\\cup B)^c)$。",
    options: ["A. 11", "B. 13", "C. 15", "D. 17"],
    correctOption: 1,
    genericConcept: "用S减去并集。",
    genericSteps: ["求 $n(A\\cup B)=20+15-8$。", "用40减去27。"],
  },
  {
    category: "情境题",
    question:
      "七年级A班32名学生：18人带饮料，22人带点心，且32人中有4人两者都不带。两者都带的有多少人？",
    options: ["A. 10人", "B. 12人", "C. 14人", "D. 16人"],
    correctOption: 1,
    genericConcept: "由总人数和都不带的人数求并集，再求交集。",
    genericSteps: [
      "求 $n(A\\cup B)=32-4$。",
      "解 $n(A\\cap B)=18+22-n(A\\cup B)$。",
    ],
  },
  {
    category: "维恩图",
    question:
      "只在A中有8人，只在B中有11人，$A\\cap B$有5人，两者之外有6人，求 $n(S)$。",
    options: ["A. 24", "B. 28", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "将维恩图的四个区域全部相加。",
    genericSteps: ["计算 $8+11+5+6$。", "结果是30。"],
  },
  {
    category: "集合运算",
    question: "德摩根定律说明 $(A\\cup B)^c$ 等于 ...",
    options: [
      "A. $A^c\\cup B^c$",
      "B. $A^c\\cap B^c$",
      "C. $A\\cap B$",
      "D. $A^c\\cup B$",
    ],
    correctOption: 1,
    genericConcept: "并集的补集是补集的交集。",
    genericSteps: ["应用德摩根第一定律。", "选择 $A^c\\cap B^c$。"],
  },
  {
    category: "数学素养",
    question:
      "一所学校有200名学生：120人参加体育，80人参加艺术，40人两者都参加。两者都不参加的百分比是多少？",
    options: ["A. 15%", "B. 20%", "C. 25%", "D. 30%"],
    correctOption: 1,
    genericConcept: "用总人数减去并集，再换算为百分比。",
    genericSteps: [
      "求 $n(O\\cup S)=120+80-40$。",
      "计算 $40/200\\times100\\%$。",
    ],
  },
  {
    category: "HOTS",
    question: "若A是满足 $x^2<50$ 的自然数集合，求 $n(A)$。",
    options: ["A. 6", "B. 7", "C. 8", "D. 9"],
    correctOption: 1,
    genericConcept: "检查平方小于50的自然数。",
    genericSteps: ["列出 $1^2$ 到 $7^2$。", "排除8及以上。"],
  },
  {
    category: "情境题",
    question:
      "80名学生中，45人会英语，38人会汉语，15人两者都不会。两者都会的有多少人？",
    options: ["A. 12人", "B. 15人", "C. 18人", "D. 20人"],
    correctOption: 2,
    genericConcept: "并集人数为 $80-15$。",
    genericSteps: ["求 $n(I\\cup M)=65$。", "计算 $45+38-65$。"],
  },
  {
    category: "TKA",
    question: "若 $A\\cap B=A$，则 ...",
    options: [
      "A. $A=B$",
      "B. $A\\subseteq B$",
      "C. $B\\subseteq A$",
      "D. A与B互不相交",
    ],
    correctOption: 1,
    genericConcept: "A的每个元素也属于B。",
    genericSteps: ["理解 $A\\cap B=A$。", "得出 $A\\subseteq B$。"],
  },
  {
    category: "UN",
    question:
      "已知 $S=\\{1,2,\\ldots,10\\}$、$A=\\{1,3,5,7,9\\}$、$B=\\{2,4,6,8,10\\}$，求 $A\\cap B^c$。",
    options: [
      "A. $\\emptyset$",
      "B. $\\{1,3,5,7,9\\}$",
      "C. $\\{2,4,6,8,10\\}$",
      "D. $S$",
    ],
    correctOption: 1,
    genericConcept: "在S中B的补集是奇数集合。",
    genericSteps: ["列出 $B^c$。", "求它与A的交集。"],
  },
  {
    category: "情境题",
    question:
      "第05区调查40户：24户订报纸，18户订杂志，8户两者都订。两者都不订的有多少户？",
    options: ["A. 4户", "B. 6户", "C. 8户", "D. 10户"],
    correctOption: 1,
    genericConcept: "用40减去订阅者的并集。",
    genericSteps: ["求 $24+18-8$。", "用40减去34。"],
  },
  {
    category: "ANBK",
    question:
      "若 $n(A)=p$、$n(B)=q$、$n(A\\cap B)=r$、$n(S)=s$，求 $n((A\\cup B)^c)$。",
    options: ["A. $s-p-q$", "B. $s-p-q+r$", "C. $p+q-r-s$", "D. $s-p-q-r$"],
    correctOption: 1,
    genericConcept: "使用 $n(S)-n(A\\cup B)$。",
    genericSteps: ["求 $n(A\\cup B)=p+q-r$。", "用s减去该并集。"],
  },
  {
    category: "数学素养",
    question:
      "图书馆记录500位访客：300人借小说，250人借非小说，120人两者都借。至少借一种的有多少人？",
    options: ["A. 400人", "B. 420人", "C. 430人", "D. 450人"],
    correctOption: 2,
    genericConcept: "使用并集公式。",
    genericSteps: ["300加250。", "减去重叠的120。"],
  },
  {
    category: "ANBK MCMA",
    question:
      "已知 $A=\\{1,2,3,4,5\\}$、$B=\\{3,4,5,6,7\\}$、$S=\\{1,2,\\ldots,8\\}$，哪些说法正确？",
    options: [
      "A. 只有(1)和(2)",
      "B. (1)、(2)、(3)",
      "C. 只有(2)和(4)",
      "D. (1)、(2)、(3)、(4)",
    ],
    correctOption: 3,
    genericConcept: "逐项验证集合运算。",
    genericSteps: ["检查交集与并集。", "检查补集与外部区域。"],
    statements: [
      { text: "$n(A\\cap B)=3$", isCorrect: true },
      { text: "$A\\cup B=\\{1,2,3,4,5,6,7\\}$", isCorrect: true },
      { text: "$A^c=\\{6,7,8\\}$", isCorrect: true },
      { text: "$n((A\\cup B)^c)=1$", isCorrect: true },
    ],
  },
  {
    category: "情境MCMA",
    question:
      "50名学生中，30人喜欢科学，25人喜欢数学，10人两者都喜欢。哪些说法正确？",
    options: [
      "A. 只有(1)和(3)",
      "B. (1)、(2)、(3)",
      "C. (2)、(3)、(4)",
      "D. (1)、(2)、(3)、(4)",
    ],
    correctOption: 3,
    genericConcept: "逐项检查维恩图区域。",
    genericSteps: ["从每一类中减去重叠人数。", "用50减去并集人数。"],
    statements: [
      { text: "只喜欢科学 $=20$", isCorrect: true },
      { text: "只喜欢数学 $=15$", isCorrect: true },
      { text: "两者都喜欢 $=10$", isCorrect: true },
      { text: "两者都不喜欢 $=5$", isCorrect: true },
    ],
  },
  {
    category: "对错题",
    question: "判断以下关于集合的每个说法是否正确。",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "使用集合的基本性质。",
    genericSteps: ["检查子集性质。", "检查相等集合和德摩根定律。"],
    statements: [
      { text: "空集是任何集合的子集。", isCorrect: true },
      { text: "若$A=B$，则$n(A)=n(B)$。", isCorrect: true },
      { text: "$(A\\cap B)^c=A^c\\cup B^c$。", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "若 $A-B=\\{1,4\\}$、$A\\cap B=\\{2,3\\}$、$B-A=\\{5,6,7\\}$，求 $n(A\\cup B)$ 和 $n(B)$。",
    options: ["A. 7和5", "B. 8和5", "C. 7和4", "D. 8和4"],
    correctOption: 0,
    genericConcept: "将三个互不重叠的区域相加，再计算B。",
    genericSteps: ["计算 $2+2+3=7$。", "计算 $n(B)=3+2=5$。"],
  },
]);

const advancedRu = createAdvancedMediumQuestionSet([
  {
    category: "Практическая задача",
    question:
      "Опросили 60 учеников: 35 любят чтение, 28 любят рисование, 15 любят и то и другое. Сколько любят только рисование?",
    options: [
      "A. 11 учеников",
      "B. 13 учеников",
      "C. 15 учеников",
      "D. 28 учеников",
    ],
    correctOption: 1,
    genericConcept: "Вычтите пересечение из числа любителей рисования.",
    genericSteps: ["Вычислите $28-15$.", "Ответ: 13 учеников."],
  },
  {
    category: "ANBK",
    question:
      "Пусть A — натуральные числа не больше 10, а B — кратные 3 не больше 10. Найдите $n(A\\cap B^c)$.",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    correctOption: 2,
    genericConcept: "Возьмите элементы A, не являющиеся кратными 3.",
    genericSteps: [
      "Перечислите A и B.",
      "Удалите B из A и посчитайте элементы.",
    ],
  },
  {
    category: "Подмножества",
    question:
      "Если $P(A)$ — булеан множества A и $A=\\{1,2\\}$, найдите $P(A)$.",
    options: [
      "A. $\\{\\emptyset,\\{1\\},\\{2\\}\\}$",
      "B. $\\{\\emptyset,\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "C. $\\{\\{1\\},\\{2\\},\\{1,2\\}\\}$",
      "D. $\\{\\emptyset,\\{1,2\\}\\}$",
    ],
    correctOption: 1,
    genericConcept: "Булеан содержит все подмножества.",
    genericSteps: [
      "Перечислите подмножества A.",
      "Включите пустое множество и A.",
    ],
  },
  {
    category: "UN",
    question:
      "В посёлке 75% имеют телефон, 60% — мотоцикл, 45% имеют оба. Какой процент не имеет ни того ни другого?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 1,
    genericConcept: "Вычтите объединение из 100%.",
    genericSteps: [
      "Найдите $75+60-45$.",
      "Вычтите процент объединения из 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Дано $n(A\\cup B)=30$, $n(A)=2n(B)$ и $n(A\\cap B)=6$. Найдите $n(B)$.",
    options: ["A. 8", "B. 10", "C. 12", "D. 14"],
    correctOption: 2,
    genericConcept: "Подставьте $n(A)=2n(B)$ в формулу включений-исключений.",
    genericSteps: ["Запишите $30=2n(B)+n(B)-6$.", "Решите: $n(B)=12$."],
  },
  {
    category: "Практическая задача",
    question:
      "Среди 30 оценок 20 учеников сдали математику, 18 — естественные науки, 12 сдали оба предмета. Сколько сдали хотя бы один?",
    options: [
      "A. 24 ученика",
      "B. 26 учеников",
      "C. 28 учеников",
      "D. 30 учеников",
    ],
    correctOption: 1,
    genericConcept: "Используйте формулу объединения.",
    genericSteps: ["Сложите 20 и 18.", "Вычтите пересечение 12."],
  },
  {
    category: "TKA",
    question:
      "Даны $A=\\{1,2,\\ldots,10\\}$, $B=\\{2,4,6,8,10\\}$ и $C=\\{1,3,5,7,9\\}$. Найдите $n(B\\cap C)$.",
    options: ["A. 0", "B. 1", "C. 2", "D. 5"],
    correctOption: 0,
    genericConcept: "Чётные и нечётные числа не имеют общих элементов.",
    genericSteps: ["Перечислите B и C.", "Общих элементов нет."],
  },
  {
    category: "Математическая грамотность",
    question:
      "Из 120 участников сообщества 80 активны на форуме A, 65 на форуме B, 40 активны на обоих. Какой процент не активен ни на одном?",
    options: ["A. 10.5%", "B. 12.5%", "C. 15%", "D. 17.5%"],
    correctOption: 1,
    genericConcept: "Найдите число вне объединения и переведите в проценты.",
    genericSteps: [
      "Найдите $n(A\\cup B)$.",
      "Вычислите $(120-n(A\\cup B))/120\\times100\\%$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Даны $A=\\{x\\mid-2\\leq x\\leq5,x\\in\\mathbb Z\\}$ и $B=\\{x\\mid0<x<7,x\\in\\mathbb Z\\}$. Найдите $n(A\\cap B)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "Посчитайте целые числа, удовлетворяющие обеим границам.",
    genericSteps: [
      "Перечислите общий интервал.",
      "Посчитайте $\{1,2,3,4,5\}$.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Дано $n(A)=20$, $n(B)=15$, $n(A\\cap B)=8$, $n(S)=40$. Найдите $n((A\\cup B)^c)$.",
    options: ["A. 11", "B. 13", "C. 15", "D. 17"],
    correctOption: 1,
    genericConcept: "Вычтите объединение из S.",
    genericSteps: ["Найдите $n(A\\cup B)=20+15-8$.", "Вычтите 27 из 40."],
  },
  {
    category: "Практическая задача",
    question:
      "В классе 7A 32 ученика: 18 имеют ланч-бокс, 22 — напиток, 4 не имеют ни того ни другого. Сколько имеют и то и другое?",
    options: [
      "A. 10 учеников",
      "B. 12 учеников",
      "C. 14 учеников",
      "D. 16 учеников",
    ],
    correctOption: 1,
    genericConcept:
      "Найдите объединение по общему числу и не имеющим ни того ни другого.",
    genericSteps: [
      "Найдите $n(A\\cup B)=32-4$.",
      "Решите $n(A\\cap B)=18+22-n(A\\cup B)$.",
    ],
  },
  {
    category: "Диаграммы Венна",
    question:
      "Только в A = 8, только в B = 11, $A\\cap B=5$, вне обоих = 6. Найдите $n(S)$.",
    options: ["A. 24", "B. 28", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "Сложите все четыре области диаграммы Венна.",
    genericSteps: ["Сложите $8+11+5+6$.", "Получится 30."],
  },
  {
    category: "Операции над множествами",
    question: "Закон де Моргана даёт $(A\\cup B)^c=$ ...",
    options: [
      "A. $A^c\\cup B^c$",
      "B. $A^c\\cap B^c$",
      "C. $A\\cap B$",
      "D. $A^c\\cup B$",
    ],
    correctOption: 1,
    genericConcept: "Дополнение объединения — пересечение дополнений.",
    genericSteps: [
      "Примените первый закон де Моргана.",
      "Выберите $A^c\\cap B^c$.",
    ],
  },
  {
    category: "Математическая грамотность",
    question:
      "В школе 200 учеников: 120 занимаются спортом, 80 — искусством, 40 — обоими. Какой процент не занимается ни тем ни другим?",
    options: ["A. 15%", "B. 20%", "C. 25%", "D. 30%"],
    correctOption: 1,
    genericConcept:
      "Вычтите объединение из общего числа и переведите в проценты.",
    genericSteps: [
      "Найдите $n(O\\cup S)=120+80-40$.",
      "Вычислите $40/200\\times100\\%$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Пусть A — натуральные числа $x$, для которых $x^2<50$. Найдите $n(A)$.",
    options: ["A. 6", "B. 7", "C. 8", "D. 9"],
    correctOption: 1,
    genericConcept: "Проверьте натуральные числа, квадрат которых меньше 50.",
    genericSteps: ["Перечислите $1^2$ до $7^2$.", "Исключите 8 и больше."],
  },
  {
    category: "Практическая задача",
    question:
      "Из 80 студентов 45 говорят по-английски, 38 по-китайски, 15 не говорят ни на одном из них. Сколько говорят на обоих?",
    options: [
      "A. 12 студентов",
      "B. 15 студентов",
      "C. 18 студентов",
      "D. 20 студентов",
    ],
    correctOption: 2,
    genericConcept: "Объединение содержит $80-15$ элементов.",
    genericSteps: ["Найдите $n(I\\cup M)=65$.", "Вычислите $45+38-65$."],
  },
  {
    category: "TKA",
    question: "Если $A\\cap B=A$, то ...",
    options: [
      "A. $A=B$",
      "B. $A\\subseteq B$",
      "C. $B\\subseteq A$",
      "D. A и B не пересекаются",
    ],
    correctOption: 1,
    genericConcept: "Каждый элемент A также является элементом B.",
    genericSteps: [
      "Понимайте $A\\cap B=A$.",
      "Сделайте вывод $A\\subseteq B$.",
    ],
  },
  {
    category: "UN",
    question:
      "Даны $S=\\{1,2,\\ldots,10\\}$, $A=\\{1,3,5,7,9\\}$ и $B=\\{2,4,6,8,10\\}$. Найдите $A\\cap B^c$.",
    options: [
      "A. $\\emptyset$",
      "B. $\\{1,3,5,7,9\\}$",
      "C. $\\{2,4,6,8,10\\}$",
      "D. $S$",
    ],
    correctOption: 1,
    genericConcept: "Дополнение B в S — множество нечётных чисел.",
    genericSteps: ["Перечислите $B^c$.", "Найдите пересечение с A."],
  },
  {
    category: "Практическая задача",
    question:
      "В районе 05 опрошено 40 семей: 24 подписаны на газету, 18 на журнал, 8 подписаны на оба. Сколько не подписаны ни на одно?",
    options: ["A. 4 семьи", "B. 6 семей", "C. 8 семей", "D. 10 семей"],
    correctOption: 1,
    genericConcept: "Вычтите объединение подписчиков из 40.",
    genericSteps: ["Найдите $24+18-8$.", "Вычтите 34 из 40."],
  },
  {
    category: "ANBK",
    question:
      "Если $n(A)=p$, $n(B)=q$, $n(A\\cap B)=r$ и $n(S)=s$, найдите $n((A\\cup B)^c)$.",
    options: ["A. $s-p-q$", "B. $s-p-q+r$", "C. $p+q-r-s$", "D. $s-p-q-r$"],
    correctOption: 1,
    genericConcept: "Используйте $n(S)-n(A\\cup B)$.",
    genericSteps: ["Найдите $n(A\\cup B)=p+q-r$.", "Вычтите это из s."],
  },
  {
    category: "Математическая грамотность",
    question:
      "Библиотека записала 500 посетителей: 300 взяли художественную литературу, 250 — научную, 120 взяли оба вида. Сколько взяли хотя бы один вид?",
    options: ["A. 400", "B. 420", "C. 430", "D. 450"],
    correctOption: 2,
    genericConcept: "Используйте формулу объединения.",
    genericSteps: ["Сложите 300 и 250.", "Вычтите пересечение 120."],
  },
  {
    category: "ANBK MCMA",
    question:
      "Даны $A=\\{1,2,3,4,5\\}$, $B=\\{3,4,5,6,7\\}$ и $S=\\{1,2,\\ldots,8\\}$. Какие утверждения верны?",
    options: [
      "A. Только (1) и (2)",
      "B. (1), (2) и (3)",
      "C. Только (2) и (4)",
      "D. (1), (2), (3) и (4)",
    ],
    correctOption: 3,
    genericConcept: "Проверьте каждую операцию над множествами.",
    genericSteps: [
      "Проверьте пересечение и объединение.",
      "Проверьте дополнение и внешнюю область.",
    ],
    statements: [
      { text: "$n(A\\cap B)=3$", isCorrect: true },
      { text: "$A\\cup B=\\{1,2,3,4,5,6,7\\}$", isCorrect: true },
      { text: "$A^c=\\{6,7,8\\}$", isCorrect: true },
      { text: "$n((A\\cup B)^c)=1$", isCorrect: true },
    ],
  },
  {
    category: "Практический MCMA",
    question:
      "Из 50 учеников 30 любят естественные науки, 25 — математику, 10 любят оба предмета. Какие утверждения верны?",
    options: [
      "A. Только (1) и (3)",
      "B. (1), (2) и (3)",
      "C. (2), (3) и (4)",
      "D. (1), (2), (3) и (4)",
    ],
    correctOption: 3,
    genericConcept: "Проверьте каждую область диаграммы Венна.",
    genericSteps: [
      "Вычтите пересечение из каждой единственной области.",
      "Вычтите объединение из 50.",
    ],
    statements: [
      { text: "Только естественные науки $=20$", isCorrect: true },
      { text: "Только математика $=15$", isCorrect: true },
      { text: "Оба предмета $=10$", isCorrect: true },
      { text: "Ни один предмет $=5$", isCorrect: true },
    ],
  },
  {
    category: "Верно/Неверно",
    question: "Определите, верно или неверно каждое утверждение о множествах.",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "Используйте основные свойства множеств.",
    genericSteps: [
      "Проверьте свойства подмножеств.",
      "Проверьте равные множества и закон де Моргана.",
    ],
    statements: [
      {
        text: "Пустое множество является подмножеством любого множества.",
        isCorrect: true,
      },
      { text: "Если $A=B$, то $n(A)=n(B)$.", isCorrect: true },
      { text: "$(A\\cap B)^c=A^c\\cup B^c$.", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "Если $A-B=\\{1,4\\}$, $A\\cap B=\\{2,3\\}$ и $B-A=\\{5,6,7\\}$, найдите $n(A\\cup B)$ и $n(B)$.",
    options: ["A. 7 и 5", "B. 8 и 5", "C. 7 и 4", "D. 8 и 4"],
    correctOption: 0,
    genericConcept: "Сложите три непересекающиеся области, затем посчитайте B.",
    genericSteps: ["Вычислите $2+2+3=7$.", "Вычислите $n(B)=3+2=5$."],
  },
]);

export const HIMPUNAN_MEDIUM_ADVANCED_QUESTIONS = {
  id: easyId,
  en: advancedEn,
  "ms-MY": advancedMsMY,
  ja: advancedJa,
  "zh-CN": advancedZhCN,
  ru: advancedRu,
} satisfies Record<Language, Record<number, EasyQuestionTranslation>>;

const createHardQuestionSet = (
  rows: MediumQuestionRow[],
): Record<number, EasyQuestionTranslation> =>
  rows.reduce<Record<number, EasyQuestionTranslation>>(
    (questions, row, index) => {
      questions[index + 76] = {
        category: row.category,
        question: row.question,
        options: row.options,
        correctAnswer: row.options[row.correctOption],
        genericConcept: row.genericConcept,
        genericSteps: row.genericSteps,
        statements: row.statements,
      };
      return questions;
    },
    {},
  );

const hardEn = createHardQuestionSet([
  {
    category: "HOTS",
    question:
      "From 100 students, 60 like Physics, 55 Chemistry, 45 Biology, 25 F and K, 20 K and B, 15 F and B, and 10 all three. How many like none?",
    options: [
      "A. 0 students",
      "B. 5 students",
      "C. 10 students",
      "D. 15 students",
    ],
    correctOption: 2,
    genericConcept: "Apply three-set inclusion-exclusion.",
    genericSteps: [
      "Add the three totals and subtract pairwise intersections.",
      "Add the triple intersection.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Given $n(A)=3n(B)$, $n(A\\cap B)=n(B)$, and $n(A\\cup B)=40$, find $n(A)$.",
    options: ["A. 20", "B. 25", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "Use inclusion-exclusion.",
    genericSteps: [
      "Write $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.",
      "Substitute $n(A)=3n(B)$ and $n(A\\cap B)=n(B)$.",
    ],
  },
  {
    category: "TKA",
    question:
      "A 120-member club surveyed 70 swimming, 65 tennis, 55 badminton; every pairwise intersection has 30 and the triple intersection has 15. How many like none?",
    options: ["A. 5 people", "B. 10 people", "C. 15 people", "D. 20 people"],
    correctOption: 0,
    genericConcept: "Use three-set inclusion-exclusion.",
    genericSteps: ["Find the union.", "Subtract the union from 120."],
  },
  {
    category: "HOTS",
    question:
      "Let $A$ be primes and $B$ odd numbers in $S=\\{1,\\ldots,20\\}$. Find $n(A-B)$.",
    options: ["A. 0", "B. 1", "C. 2", "D. 3"],
    correctOption: 1,
    genericConcept: "Only the prime 2 is in A but not in B.",
    genericSteps: ["List A and B.", "Remove B from A."],
  },
  {
    category: "ANBK HOTS",
    question: "If $P(A)$ is the power set and $n(P(A))=64$, find $n(A)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 2,
    genericConcept: "A power set has $2^{n(A)}$ elements.",
    genericSteps: ["Write $64=2^{n(A)}$.", "Use $64=2^6$."],
  },
  {
    category: "Mathematical Literacy",
    question:
      "An e-commerce app surveyed 500 users: 320 bought electronics, 280 bought clothing, 160 bought both. What percentage bought at least one category?",
    options: ["A. 80%", "B. 85%", "C. 88%", "D. 90%"],
    correctOption: 2,
    genericConcept: "Find the union, then convert it to a percentage.",
    genericSteps: [
      "Calculate $320+280-160$.",
      "Divide the union by 500 and multiply by 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "If $A=\\{1,2,\\ldots,n\\}$ and $n(P(A))=128$, find the sum of all elements of A.",
    options: ["A. 21", "B. 28", "C. 36", "D. 45"],
    correctOption: 1,
    genericConcept: "Find $n(A)$ from $n(P(A))=2^{n(A)}$.",
    genericSteps: ["Solve $128=2^{n(A)}$.", "Use $1+2+\\cdots+7$."],
  },
  {
    category: "TKA",
    question:
      "A 90-student survey records reading M, music Mu, and sports O, with pairwise intersections 20,18,15 and triple intersection 8. How many like none?",
    options: [
      "A. 2 students",
      "B. 4 students",
      "C. 6 students",
      "D. 8 students",
    ],
    correctOption: 2,
    genericConcept: "Apply three-set inclusion-exclusion.",
    genericSteps: ["Compute the union.", "Subtract the union from 90."],
  },
  {
    category: "HOTS",
    question:
      "If $n(A\\triangle B)=20$, $n(A\\cap B)=8$, and $n(A)=n(B)$, find $n(A)$.",
    options: ["A. 14", "B. 16", "C. 18", "D. 20"],
    correctOption: 2,
    genericConcept: "Use $n(A\\triangle B)=n(A)+n(B)-2n(A\\cap B)$.",
    genericSteps: ["Substitute $n(A)=n(B)$.", "Solve $20=2n(A)-16$."],
  },
  {
    category: "Analytical HOTS",
    question:
      "From 150 respondents: $n(A)=90$, $n(B)=80$, $n(C)=70$, pairwise intersections 40,35,30, and triple intersection 20. How many like exactly one category?",
    options: ["A. 90 people", "B. 60 people", "C. 65 people", "D. 70 people"],
    correctOption: 0,
    genericConcept: "Count only-A, only-B, and only-C.",
    genericSteps: ["Compute each only-region.", "Add the three results."],
  },
  {
    category: "ANBK HOTS",
    question:
      "Survey results for products X,Y,Z give totals 120,100,80; pairwise intersections 50,40,35; triple intersection 20. How many use at least one?",
    options: [
      "A. 195 people",
      "B. 200 people",
      "C. 185 people",
      "D. 175 people",
    ],
    correctOption: 0,
    genericConcept: "Apply three-set inclusion-exclusion.",
    genericSteps: [
      "Add the three totals.",
      "Subtract pairwise intersections and add the triple intersection.",
    ],
  },
  {
    category: "TKA",
    question:
      "In universe U, $n(U)=100$, $n(A)=40$, $n(B)=35$, and $n(A'\\cap B')=30$. Find $n(A\\cap B)$.",
    options: ["A. 3", "B. 5", "C. 7", "D. 9"],
    correctOption: 1,
    genericConcept: "Use complements and inclusion-exclusion.",
    genericSteps: [
      "Find $n(A\\cup B)=100-30$.",
      "Solve $n(A\\cap B)=40+35-n(A\\cup B)$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "A has 5 elements and B has 4. How many possible values can $n(A\\cap B)$ have?",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "The intersection ranges from 0 to min(5,4).",
    genericSteps: ["List 0,1,2,3,4.", "Count five values."],
  },
  {
    category: "Literacy",
    question:
      "For supermarket categories: 60% vegetables, 55% fruit, 40% meat; every pairwise overlap is 20% and the triple overlap is 10%. What percentage buy none?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 0,
    genericConcept: "Subtract the union from 100%.",
    genericSteps: [
      "Apply three-set inclusion-exclusion.",
      "Subtract the union percentage from 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "For $A,B\\subseteq S$, $n(S)=n$, $n(A)=a$, $n(B)=b$, and $A\\cap B=\\emptyset$, find $n(A'\\cap B)$.",
    options: ["A. $n-a-b$", "B. $b$", "C. $a-b$", "D. $n-a$"],
    correctOption: 1,
    genericConcept: "Disjoint B lies entirely in $A'$.",
    genericSteps: ["Check $A\\cap B=\\emptyset$.", "Conclude $A'\\cap B=B$."],
  },
  {
    category: "HOTS TKA",
    question:
      "Every student in a class studies at least one of three languages. Given the totals and pairwise intersections, and total 40, find $n(I\\cap M\\cap J)$.",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "The union is 40.",
    genericSteps: [
      "Apply three-set inclusion-exclusion.",
      "Solve for the triple intersection.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Among 200 residents, 80% have ID cards, 70% family cards, 60% health cards, each pairwise intersection is 40%, and the triple intersection is 25%. What percentage have none?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 2,
    genericConcept: "Use inclusion-exclusion and subtract from 100%.",
    genericSteps: ["Compute the union percentage.", "Subtract it from 100%."],
  },
  {
    category: "HOTS MCMA",
    question:
      "Given $A=\\{1,2,3,4,5\\}$, $B=\\{x\\mid x^2\\leq16,x\\in\\mathbb N\\}$, and $S=\\{1,\\ldots,10\\}$, which statements are TRUE?",
    options: [
      "A. (1) only",
      "B. (1), (2), and (3)",
      "C. (3) and (4)",
      "D. (1), (2), (3), and (4)",
    ],
    correctOption: 0,
    genericConcept: "B has four elements and is a subset of A.",
    genericSteps: [
      "Verify intersections and complements.",
      "Verify symmetric difference and subset status.",
    ],
    statements: [
      { text: "$A\\cap B=\\{1,2,3,4\\}$", isCorrect: true },
      { text: "$n(A\\triangle B)=2$", isCorrect: false },
      { text: "$n((A\\cup B)^c)=6$", isCorrect: false },
      { text: "$B\\subset A$", isCorrect: true },
    ],
  },
  {
    category: "HOTS Analytical",
    question: "Determine True or False for each set statement.",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "Use basic and De Morgan properties.",
    genericSteps: [
      "Check the union-intersection relationship.",
      "Check power-set and symmetric-difference properties.",
    ],
    statements: [
      {
        text: "If $n(A\\cup B)=n(A)+n(B)$, then $A\\cap B=\\emptyset$.",
        isCorrect: true,
      },
      { text: "The empty set has 0 subsets.", isCorrect: false },
      { text: "$A\\triangle B=(A\\cup B)-(A\\cap B)$.", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "For four pairwise disjoint sets $A_1,A_2,A_3,A_4$, each with n elements, find $n(A_1\\cup A_2\\cup A_3\\cup A_4)$.",
    options: ["A. $n$", "B. $2n$", "C. $3n$", "D. $4n$"],
    correctOption: 3,
    genericConcept: "The cardinality of a disjoint union is the sum.",
    genericSteps: ["Apply $n(A_i\\cap A_j)=0$.", "Add the four cardinalities."],
  },
  {
    category: "Literacy",
    question:
      "A survey of 1,000 residents finds 650 read newspapers and 580 watch TV news, with 420 doing both. Which conclusion is correct?",
    options: [
      "A. A majority watch TV only",
      "B. Exactly 190 follow neither source",
      "C. More read newspapers only than watch TV only",
      "D. Everyone follows at least one source",
    ],
    correctOption: 1,
    genericConcept: "Subtract the union from 1,000.",
    genericSteps: ["Find $650+580-420$.", "Subtract 810 from 1,000."],
  },
  {
    category: "HOTS",
    question:
      "Given $n(A)=15$ and $n(B)=12$, what is the maximum possible $n(A\\cup B)$?",
    options: ["A. 12", "B. 15", "C. 25", "D. 27"],
    correctOption: 3,
    genericConcept: "The maximum occurs when the sets are disjoint.",
    genericSteps: ["Set $n(A\\cap B)=0$.", "Compute $15+12$."],
  },
  {
    category: "HOTS MCMA TKA",
    question:
      "From 80 students, 50 like Mathematics, 45 like Science, 30 like both, and 5 like neither. Which statements are TRUE?",
    options: [
      "A. (1) and (2) only",
      "B. (1), (2), and (3)",
      "C. (2) and (4) only",
      "D. (1), (2), (3), and (4)",
    ],
    correctOption: 3,
    genericConcept: "Verify every Venn-region statement.",
    genericSteps: [
      "Find the union.",
      "Subtract overlap regions and convert to percentage.",
    ],
    statements: [
      { text: "$n(M\\cup I)=75$", isCorrect: true },
      { text: "Mathematics only $=20$", isCorrect: true },
      { text: "Science only $=15$", isCorrect: true },
      { text: "At least one subject $=93{,}75\\%$", isCorrect: true },
    ],
  },
  {
    category: "HOTS",
    question: "For sets A and B, when is $x\\notin A\\cup B$ true?",
    options: [
      "A. $x\\notin A$ or $x\\notin B$",
      "B. $x\\notin A$ and $x\\notin B$",
      "C. $x\\in A$ and $x\\in B$",
      "D. $x\\in A^c$ or $x\\in B^c$",
    ],
    correctOption: 1,
    genericConcept: "Outside the union means outside both sets.",
    genericSteps: [
      "Apply De Morgan's law.",
      "Conclude $x\\notin A$ and $x\\notin B$.",
    ],
  },
  {
    category: "HOTS Combined",
    question:
      "A school has 200 students; 80 join Mathematics, 70 Science, 60 Social Science, pairwise intersections 30,25,20, and triple intersection 10. Which statements are TRUE?",
    options: [
      "A. (1),(2),(3),and(4)",
      "B. (1),(2),and(3)",
      "C. (2),(3),and(4)",
      "D. (1)and(4)",
    ],
    correctOption: 0,
    genericConcept: "Verify all four statements by inclusion-exclusion.",
    genericSteps: [
      "Find the union.",
      "Find each only-region and outside count.",
    ],
    statements: [
      { text: "$n(M\\cup I\\cup IS)=145$", isCorrect: true },
      { text: "Students outside all clubs $=55$", isCorrect: true },
      { text: "Only Mathematics $=40$", isCorrect: true },
      { text: "$n(I\\cap IS)-n(M\\cap I\\cap IS)=15$", isCorrect: true },
    ],
  },
]);

const hardMsMY = createHardQuestionSet([
  {
    category: "HOTS",
    question:
      "Daripada 100 pelajar, 60 suka Fizik, 55 Kimia, 45 Biologi, 25 F dan K, 20 K dan B, 15 F dan B, dan 10 ketiga-tiganya. Berapa yang tidak suka mana-mana?",
    options: ["A. 0 pelajar", "B. 5 pelajar", "C. 10 pelajar", "D. 15 pelajar"],
    correctOption: 2,
    genericConcept: "Gunakan inklusi-eksklusi tiga set.",
    genericSteps: [
      "Tambah tiga jumlah dan tolak persilangan pasangan.",
      "Tambah persilangan tiga set.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Diberi $n(A)=3n(B)$, $n(A\\cap B)=n(B)$, dan $n(A\\cup B)=40$, cari $n(A)$.",
    options: ["A. 20", "B. 25", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "Gunakan inklusi-eksklusi.",
    genericSteps: [
      "Tulis $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.",
      "Gantikan $n(A)=3n(B)$ dan $n(A\\cap B)=n(B)$.",
    ],
  },
  {
    category: "TKA",
    question:
      "Kelab 120 ahli ditinjau: 70 suka renang, 65 tenis, 55 badminton; setiap persilangan pasangan 30 dan persilangan tiga 15. Berapa tidak suka mana-mana?",
    options: ["A. 5 orang", "B. 10 orang", "C. 15 orang", "D. 20 orang"],
    correctOption: 0,
    genericConcept: "Gunakan inklusi-eksklusi tiga set.",
    genericSteps: ["Cari kesatuan.", "Tolakkan kesatuan daripada 120."],
  },
  {
    category: "HOTS",
    question:
      "Biarkan A nombor perdana dan B nombor ganjil dalam $S=\\{1,\\ldots,20\\}$. Cari $n(A-B)$.",
    options: ["A. 0", "B. 1", "C. 2", "D. 3"],
    correctOption: 1,
    genericConcept: "Hanya 2 ialah nombor perdana yang bukan ganjil.",
    genericSteps: ["Senaraikan A dan B.", "Buang B daripada A."],
  },
  {
    category: "ANBK HOTS",
    question: "Jika $P(A)$ ialah set kuasa dan $n(P(A))=64$, cari $n(A)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 2,
    genericConcept: "Set kuasa mempunyai $2^{n(A)}$ unsur.",
    genericSteps: ["Tulis $64=2^{n(A)}$.", "Gunakan $64=2^6$."],
  },
  {
    category: "Literasi Matematik",
    question:
      "Aplikasi membeli-belah menyukat 500 pengguna: 320 beli elektronik, 280 pakaian, 160 kedua-duanya. Berapa peratus membeli sekurang-kurangnya satu?",
    options: ["A. 80%", "B. 85%", "C. 88%", "D. 90%"],
    correctOption: 2,
    genericConcept: "Cari kesatuan, kemudian tukarkan kepada peratus.",
    genericSteps: [
      "Hitung $320+280-160$.",
      "Bahagikan kesatuan dengan 500 dan darab 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Jika $A=\\{1,2,\\ldots,n\\}$ dan $n(P(A))=128$, cari jumlah semua unsur A.",
    options: ["A. 21", "B. 28", "C. 36", "D. 45"],
    correctOption: 1,
    genericConcept: "Cari $n(A)$ daripada $n(P(A))=2^{n(A)}$.",
    genericSteps: ["Selesaikan $128=2^{n(A)}$.", "Gunakan $1+2+\\cdots+7$."],
  },
  {
    category: "TKA",
    question:
      "Tinjauan 90 pelajar mencatat membaca M, muzik Mu dan sukan O, dengan persilangan pasangan 20,18,15 dan tiga set 8. Berapa tidak suka mana-mana?",
    options: ["A. 2 pelajar", "B. 4 pelajar", "C. 6 pelajar", "D. 8 pelajar"],
    correctOption: 2,
    genericConcept: "Gunakan inklusi-eksklusi tiga set.",
    genericSteps: ["Hitung kesatuan.", "Tolakkan kesatuan daripada 90."],
  },
  {
    category: "HOTS",
    question:
      "Jika $n(A\\triangle B)=20$, $n(A\\cap B)=8$, dan $n(A)=n(B)$, cari $n(A)$.",
    options: ["A. 14", "B. 16", "C. 18", "D. 20"],
    correctOption: 2,
    genericConcept: "Gunakan $n(A\\triangle B)=n(A)+n(B)-2n(A\\cap B)$.",
    genericSteps: ["Gantikan $n(A)=n(B)$.", "Selesaikan $20=2n(A)-16$."],
  },
  {
    category: "HOTS Analitik",
    question:
      "Daripada 150 responden: $n(A)=90$, $n(B)=80$, $n(C)=70$, persilangan pasangan 40,35,30, dan tiga set 20. Berapa suka tepat satu kategori?",
    options: ["A. 90 orang", "B. 60 orang", "C. 65 orang", "D. 70 orang"],
    correctOption: 0,
    genericConcept: "Kira hanya-A, hanya-B, dan hanya-C.",
    genericSteps: ["Hitung setiap kawasan hanya.", "Tambah ketiga-tiga hasil."],
  },
  {
    category: "ANBK HOTS",
    question:
      "Tinjauan produk X,Y,Z mempunyai jumlah 120,100,80; persilangan pasangan 50,40,35; tiga set 20. Berapa menggunakan sekurang-kurangnya satu?",
    options: ["A. 195 orang", "B. 200 orang", "C. 185 orang", "D. 175 orang"],
    correctOption: 0,
    genericConcept: "Gunakan inklusi-eksklusi tiga set.",
    genericSteps: [
      "Tambah tiga jumlah.",
      "Tolakkan persilangan pasangan dan tambah persilangan tiga set.",
    ],
  },
  {
    category: "TKA",
    question:
      "Dalam semesta U, $n(U)=100$, $n(A)=40$, $n(B)=35$, dan $n(A'\\cap B')=30$. Cari $n(A\\cap B)$.",
    options: ["A. 3", "B. 5", "C. 7", "D. 9"],
    correctOption: 1,
    genericConcept: "Gunakan pelengkap dan inklusi-eksklusi.",
    genericSteps: [
      "Cari $n(A\\cup B)=100-30$.",
      "Selesaikan $n(A\\cap B)=40+35-n(A\\cup B)$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "A mempunyai 5 unsur dan B mempunyai 4. Berapa banyak nilai mungkin bagi $n(A\\cap B)$?",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "Persilangan bernilai 0 hingga min(5,4).",
    genericSteps: ["Senaraikan 0,1,2,3,4.", "Kira lima nilai."],
  },
  {
    category: "Literasi",
    question:
      "Untuk kategori pasar raya: 60% sayur, 55% buah, 40% daging; setiap pertindihan pasangan 20% dan tiga set 10%. Berapa peratus tidak membeli mana-mana?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 0,
    genericConcept: "Tolakkan kesatuan daripada 100%.",
    genericSteps: [
      "Gunakan inklusi-eksklusi tiga set.",
      "Tolakkan peratus kesatuan daripada 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Untuk $A,B\\subseteq S$, $n(S)=n$, $n(A)=a$, $n(B)=b$, dan $A\\cap B=\\emptyset$, cari $n(A'\\cap B)$.",
    options: ["A. $n-a-b$", "B. $b$", "C. $a-b$", "D. $n-a$"],
    correctOption: 1,
    genericConcept: "B yang saling asing sepenuhnya terletak dalam $A'$.",
    genericSteps: ["Semak $A\\cap B=\\emptyset$.", "Kesimpulan $A'\\cap B=B$."],
  },
  {
    category: "HOTS TKA",
    question:
      "Dalam kelas, setiap pelajar belajar sekurang-kurangnya satu daripada tiga bahasa. Diberi jumlah, persilangan pasangan dan 40 pelajar, cari $n(I\\cap M\\cap J)$.",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "Kesatuan ialah 40.",
    genericSteps: [
      "Gunakan inklusi-eksklusi tiga set.",
      "Selesaikan persilangan tiga set.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Dalam 200 penduduk, 80% ada kad pengenalan, 70% kad keluarga, 60% kad kesihatan, setiap persilangan pasangan 40%, dan tiga set 25%. Berapa peratus tidak mempunyai mana-mana?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 2,
    genericConcept: "Gunakan inklusi-eksklusi dan tolak daripada 100%.",
    genericSteps: ["Hitung peratus kesatuan.", "Tolakkan daripada 100%."],
  },
  {
    category: "HOTS MCMA",
    question:
      "Diberi $A=\\{1,2,3,4,5\\}$, $B=\\{x\\mid x^2\\leq16,x\\in\\mathbb N\\}$, dan $S=\\{1,\\ldots,10\\}$, pernyataan manakah BENAR?",
    options: [
      "A. (1) sahaja",
      "B. (1),(2),dan(3)",
      "C. (3)dan(4)",
      "D. (1),(2),(3),dan(4)",
    ],
    correctOption: 0,
    genericConcept: "B mempunyai empat unsur dan subset A.",
    genericSteps: [
      "Semak persilangan dan pelengkap.",
      "Semak beza simetri dan status subset.",
    ],
    statements: [
      { text: "$A\\cap B=\\{1,2,3,4\\}$", isCorrect: true },
      { text: "$n(A\\triangle B)=2$", isCorrect: false },
      { text: "$n((A\\cup B)^c)=6$", isCorrect: false },
      { text: "$B\\subset A$", isCorrect: true },
    ],
  },
  {
    category: "HOTS Analitik",
    question: "Tentukan Benar atau Salah bagi setiap pernyataan set.",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "Gunakan sifat set dan De Morgan.",
    genericSteps: [
      "Semak hubungan kesatuan dan persilangan.",
      "Semak set kuasa dan beza simetri.",
    ],
    statements: [
      {
        text: "Jika $n(A\\cup B)=n(A)+n(B)$, maka $A\\cap B=\\emptyset$.",
        isCorrect: true,
      },
      { text: "Set kosong mempunyai 0 subset.", isCorrect: false },
      { text: "$A\\triangle B=(A\\cup B)-(A\\cap B)$.", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "Empat set $A_1,A_2,A_3,A_4$ saling lepas, masing-masing n unsur. Cari $n(A_1\\cup A_2\\cup A_3\\cup A_4)$.",
    options: ["A. $n$", "B. $2n$", "C. $3n$", "D. $4n$"],
    correctOption: 3,
    genericConcept: "Kadinaliti kesatuan set saling asing ialah jumlahnya.",
    genericSteps: ["Gunakan $n(A_i\\cap A_j)=0$.", "Tambah empat kardinaliti."],
  },
  {
    category: "Literasi",
    question:
      "Tinjauan 1,000 penduduk mendapati 650 baca akhbar dan 580 tonton berita TV, 420 kedua-duanya. Kesimpulan yang betul?",
    options: [
      "A. Majoriti hanya tonton TV",
      "B. Tepat 190 tidak mengikuti mana-mana",
      "C. Lebih ramai hanya baca akhbar",
      "D. Semua mengikuti sekurang-kurangnya satu",
    ],
    correctOption: 1,
    genericConcept: "Tolakkan kesatuan daripada 1,000.",
    genericSteps: ["Cari $650+580-420$.", "Tolakkan 810 daripada 1,000."],
  },
  {
    category: "HOTS",
    question: "Diberi $n(A)=15$ dan $n(B)=12$, apakah maksimum $n(A\\cup B)$?",
    options: ["A. 12", "B. 15", "C. 25", "D. 27"],
    correctOption: 3,
    genericConcept: "Maksimum berlaku apabila set saling lepas.",
    genericSteps: ["Tetapkan $n(A\\cap B)=0$.", "Hitung $15+12$."],
  },
  {
    category: "HOTS MCMA TKA",
    question:
      "Daripada 80 pelajar, 50 suka Matematik, 45 Sains, 30 kedua-duanya, dan 5 tidak kedua-duanya. Pernyataan manakah BENAR?",
    options: [
      "A. (1)dan(2) sahaja",
      "B. (1),(2),dan(3)",
      "C. (2)dan(4) sahaja",
      "D. (1),(2),(3),dan(4)",
    ],
    correctOption: 3,
    genericConcept: "Semak setiap pernyataan kawasan Venn.",
    genericSteps: [
      "Cari kesatuan.",
      "Tolakkan kawasan pertindihan dan tukar kepada peratus.",
    ],
    statements: [
      { text: "$n(M\\cup I)=75$", isCorrect: true },
      { text: "Hanya Matematik $=20$", isCorrect: true },
      { text: "Hanya Sains $=15$", isCorrect: true },
      {
        text: "Sekurang-kurangnya satu mata pelajaran $=93{,}75\\%$",
        isCorrect: true,
      },
    ],
  },
  {
    category: "HOTS",
    question: "Untuk set A dan B, bila $x\\notin A\\cup B$ benar?",
    options: [
      "A. $x\\notin A$ atau $x\\notin B$",
      "B. $x\\notin A$ dan $x\\notin B$",
      "C. $x\\in A$ dan $x\\in B$",
      "D. $x\\in A^c$ atau $x\\in B^c$",
    ],
    correctOption: 1,
    genericConcept: "Di luar kesatuan bermaksud di luar kedua-dua set.",
    genericSteps: [
      "Gunakan hukum De Morgan.",
      "Kesimpulannya $x\\notin A$ dan $x\\notin B$.",
    ],
  },
  {
    category: "HOTS Gabungan",
    question:
      "Sekolah 200 pelajar: 80 ikut Matematik, 70 Sains, 60 IPS, persilangan pasangan 30,25,20, dan tiga set 10. Pernyataan manakah BENAR?",
    options: [
      "A. (1),(2),(3),dan(4)",
      "B. (1),(2),dan(3)",
      "C. (2),(3),dan(4)",
      "D. (1)dan(4)",
    ],
    correctOption: 0,
    genericConcept: "Semak semua pernyataan dengan inklusi-eksklusi.",
    genericSteps: ["Cari kesatuan.", "Cari kawasan hanya dan kawasan luar."],
    statements: [
      { text: "$n(M\\cup I\\cup IS)=145$", isCorrect: true },
      { text: "Pelajar di luar semua kelab $=55$", isCorrect: true },
      { text: "Hanya Matematik $=40$", isCorrect: true },
      { text: "$n(I\\cap IS)-n(M\\cap I\\cap IS)=15$", isCorrect: true },
    ],
  },
]);

const hardJa = createHardQuestionSet([
  {
    category: "HOTS",
    question:
      "100人の生徒で、物理60人、化学55人、生物45人、物理と化学25人、化学と生物20人、物理と生物15人、3教科とも10人です。どれも好きでない人は何人ですか？",
    options: ["A. 0人", "B. 5人", "C. 10人", "D. 15人"],
    correctOption: 2,
    genericConcept: "3集合の包除原理を使います。",
    genericSteps: [
      "3つの人数を足し、対ごとの共通部分を引きます。",
      "3つの共通部分を加えます。",
    ],
  },
  {
    category: "HOTS",
    question:
      "$n(A)=3n(B)$、$n(A\\cap B)=n(B)$、$n(A\\cup B)=40$ のとき、$n(A)$ を求めなさい。",
    options: ["A. 20", "B. 25", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "包除原理を使います。",
    genericSteps: [
      "$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$ とします。",
      "$n(A)=3n(B)$、$n(A\\cap B)=n(B)$ を代入します。",
    ],
  },
  {
    category: "TKA",
    question:
      "120人のクラブ会員を調査し、70人が水泳、65人がテニス、55人がバドミントンです。2競技の共通部分はそれぞれ30人、3競技の共通部分は15人です。どれも好きでない人は何人ですか？",
    options: ["A. 5人", "B. 10人", "C. 15人", "D. 20人"],
    correctOption: 0,
    genericConcept: "3集合の包除原理を使います。",
    genericSteps: ["和集合を求めます。", "和集合を120から引きます。"],
  },
  {
    category: "HOTS",
    question:
      "$S=\\{1,\\ldots,20\\}$ でAを素数、Bを奇数とします。$n(A-B)$ を求めなさい。",
    options: ["A. 0", "B. 1", "C. 2", "D. 3"],
    correctOption: 1,
    genericConcept: "奇数ではない素数は2だけです。",
    genericSteps: ["AとBを列挙します。", "AからBを除きます。"],
  },
  {
    category: "ANBK HOTS",
    question:
      "$P(A)$ をべき集合とするとき、$n(P(A))=64$なら $n(A)$ はいくつですか？",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 2,
    genericConcept: "べき集合の要素数は $2^{n(A)}$ です。",
    genericSteps: ["$64=2^{n(A)}$ とします。", "$64=2^6$ を使います。"],
  },
  {
    category: "数学的リテラシー",
    question:
      "500人のEC利用者で、320人が電子機器、280人が衣類、160人が両方を購入しました。少なくとも一方を購入した割合は？",
    options: ["A. 80%", "B. 85%", "C. 88%", "D. 90%"],
    correctOption: 2,
    genericConcept: "和集合を求めてパーセントにします。",
    genericSteps: [
      "$320+280-160$ を計算します。",
      "和集合を500で割り100%を掛けます。",
    ],
  },
  {
    category: "HOTS",
    question:
      "$A=\\{1,2,\\ldots,n\\}$、$n(P(A))=128$ のとき、Aの要素の和はいくらですか？",
    options: ["A. 21", "B. 28", "C. 36", "D. 45"],
    correctOption: 1,
    genericConcept: "$n(P(A))=2^{n(A)}$ から$n(A)$を求めます。",
    genericSteps: [
      "$128=2^{n(A)}$ を解きます。",
      "$1+2+\\cdots+7$ を計算します。",
    ],
  },
  {
    category: "TKA",
    question:
      "90人の調査で、読書M、音楽Mu、スポーツOの共通部分がそれぞれ20、18、15、3つの共通部分が8です。どれも好きでない人は何人ですか？",
    options: ["A. 2人", "B. 4人", "C. 6人", "D. 8人"],
    correctOption: 2,
    genericConcept: "3集合の包除原理を使います。",
    genericSteps: ["和集合を計算します。", "和集合を90から引きます。"],
  },
  {
    category: "HOTS",
    question:
      "$n(A\\triangle B)=20$、$n(A\\cap B)=8$、$n(A)=n(B)$ のとき、$n(A)$ を求めなさい。",
    options: ["A. 14", "B. 16", "C. 18", "D. 20"],
    correctOption: 2,
    genericConcept: "$n(A\\triangle B)=n(A)+n(B)-2n(A\\cap B)$ を使います。",
    genericSteps: ["$n(A)=n(B)$ を代入します。", "$20=2n(A)-16$ を解きます。"],
  },
  {
    category: "HOTS分析",
    question:
      "150人の回答者で、$n(A)=90$、$n(B)=80$、$n(C)=70$、対ごとの共通部分が40、35、30、3つの共通部分が20です。ちょうど1つ好きな人は何人ですか？",
    options: ["A. 90人", "B. 60人", "C. 65人", "D. 70人"],
    correctOption: 0,
    genericConcept: "Aだけ、Bだけ、Cだけを数えます。",
    genericSteps: ["各領域を計算します。", "3つの結果を足します。"],
  },
  {
    category: "ANBK HOTS",
    question:
      "製品X,Y,Zの調査では、それぞれ120、100、80人、対ごとの共通部分が50、40、35人、3つの共通部分が20人です。少なくとも1つを使う人は何人ですか？",
    options: ["A. 195人", "B. 200人", "C. 185人", "D. 175人"],
    correctOption: 0,
    genericConcept: "3集合の包除原理を使います。",
    genericSteps: [
      "3つの人数を足します。",
      "対ごとの共通部分を引き、3つの共通部分を加えます。",
    ],
  },
  {
    category: "TKA",
    question:
      "全体Uで$n(U)=100$、$n(A)=40$、$n(B)=35$、$n(A'\\cap B')=30$ のとき、$n(A\\cap B)$ を求めなさい。",
    options: ["A. 3", "B. 5", "C. 7", "D. 9"],
    correctOption: 1,
    genericConcept: "補集合と包除原理を使います。",
    genericSteps: [
      "$n(A\\cup B)=100-30$ を求めます。",
      "$n(A\\cap B)=40+35-n(A\\cup B)$ を解きます。",
    ],
  },
  {
    category: "HOTS",
    question:
      "Aは5個、Bは4個の要素を持つとき、$n(A\\cap B)$ の取りうる値はいくつありますか？",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "共通部分は0からmin(5,4)までです。",
    genericSteps: ["0、1、2、3、4を列挙します。", "5個あります。"],
  },
  {
    category: "リテラシー",
    question:
      "野菜60%、果物55%、肉40%の購買調査で、対ごとの重なりは20%、3つの重なりは10%です。どれも買わない人は何パーセントですか？",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 0,
    genericConcept: "和集合を100%から引きます。",
    genericSteps: ["3集合の包除原理を使います。", "和集合を100%から引きます。"],
  },
  {
    category: "HOTS",
    question:
      "$A,B\\subseteq S$、$n(S)=n$、$n(A)=a$、$n(B)=b$、$A\\cap B=\\emptyset$ のとき、$n(A'\\cap B)$ を求めなさい。",
    options: ["A. $n-a-b$", "B. $b$", "C. $a-b$", "D. $n-a$"],
    correctOption: 1,
    genericConcept: "互いに素なBはすべてA'に含まれます。",
    genericSteps: [
      "$A\\cap B=\\emptyset$ を確認します。",
      "$A'\\cap B=B$ と結論します。",
    ],
  },
  {
    category: "HOTS TKA",
    question:
      "クラスでは全員が英語、中国語、日本語の少なくとも1つを学びます。人数と対ごとの共通部分、全体40人が与えられたとき、$n(I\\cap M\\cap J)$ を求めなさい。",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "和集合は40です。",
    genericSteps: ["3集合の包除原理を使います。", "3つの共通部分を求めます。"],
  },
  {
    category: "ANBK",
    question:
      "200人の住民で、IDカード80%、家族カード70%、健康カード60%、対ごとの共通部分が40%、3つの共通部分が25%です。どれも持たない人は何パーセントですか？",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 2,
    genericConcept: "包除原理を使い、100%から引きます。",
    genericSteps: ["和集合の割合を計算します。", "100%から引きます。"],
  },
  {
    category: "HOTS MCMA",
    question:
      "$A=\\{1,2,3,4,5\\}$、$B=\\{x\\mid x^2\\leq16,x\\in\\mathbb N\\}$、$S=\\{1,\\ldots,10\\}$ のとき、正しい記述はどれですか？",
    options: [
      "A. (1)だけ",
      "B. (1),(2),(3)",
      "C. (3)と(4)",
      "D. (1),(2),(3),(4)",
    ],
    correctOption: 0,
    genericConcept: "Bは4要素で、Aの真部分集合です。",
    genericSteps: [
      "共通部分と補集合を確認します。",
      "対称差と部分集合を確認します。",
    ],
    statements: [
      { text: "$A\\cap B=\\{1,2,3,4\\}$", isCorrect: true },
      { text: "$n(A\\triangle B)=2$", isCorrect: false },
      { text: "$n((A\\cup B)^c)=6$", isCorrect: false },
      { text: "$B\\subset A$", isCorrect: true },
    ],
  },
  {
    category: "HOTS分析",
    question: "集合に関する各記述の正誤を判定しなさい。",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "集合の基本性質とド・モルガンの法則を使います。",
    genericSteps: [
      "和集合と共通部分の関係を確認します。",
      "べき集合と対称差を確認します。",
    ],
    statements: [
      {
        text: "$n(A\\cup B)=n(A)+n(B)$なら$A\\cap B=\\emptyset$。",
        isCorrect: true,
      },
      { text: "空集合の部分集合は0個。", isCorrect: false },
      { text: "$A\\triangle B=(A\\cup B)-(A\\cap B)$。", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "互いに素な4集合$A_1,A_2,A_3,A_4$がそれぞれn個の要素を持つとき、和集合の要素数はいくらですか？",
    options: ["A. $n$", "B. $2n$", "C. $3n$", "D. $4n$"],
    correctOption: 3,
    genericConcept: "互いに素な集合の和集合は要素数を足します。",
    genericSteps: [
      "$n(A_i\\cap A_j)=0$ を使います。",
      "4つの要素数を足します。",
    ],
  },
  {
    category: "リテラシー",
    question:
      "1000人の調査で、新聞650人、テレビニュース580人、両方420人です。正しい結論はどれですか？",
    options: [
      "A. 大多数がテレビだけを見る",
      "B. どちらも見ないのは190人",
      "C. 新聞だけを見る人がテレビだけより多い",
      "D. 全員が少なくとも一方を見る",
    ],
    correctOption: 1,
    genericConcept: "和集合を1000から引きます。",
    genericSteps: ["$650+580-420$ を求めます。", "810を1000から引きます。"],
  },
  {
    category: "HOTS",
    question:
      "$n(A)=15$、$n(B)=12$ のとき、$n(A\\cup B)$ の最大値はいくらですか？",
    options: ["A. 12", "B. 15", "C. 25", "D. 27"],
    correctOption: 3,
    genericConcept: "集合が互いに素なとき最大になります。",
    genericSteps: ["$n(A\\cap B)=0$ とします。", "$15+12$ を計算します。"],
  },
  {
    category: "HOTS MCMA TKA",
    question:
      "80人の生徒で、数学50人、理科45人、両方30人、どちらも好きでない人5人です。正しい記述はどれですか？",
    options: [
      "A. (1)と(2)だけ",
      "B. (1),(2),(3)",
      "C. (2)と(4)だけ",
      "D. (1),(2),(3),(4)",
    ],
    correctOption: 3,
    genericConcept: "ベン図の各記述を確認します。",
    genericSteps: ["和集合を求めます。", "片方だけを引き、割合にします。"],
    statements: [
      { text: "$n(M\\cup I)=75$", isCorrect: true },
      { text: "数学だけ $=20$", isCorrect: true },
      { text: "理科だけ $=15$", isCorrect: true },
      { text: "少なくとも一方 $=93{,}75\\%$", isCorrect: true },
    ],
  },
  {
    category: "HOTS",
    question: "集合AとBで、いつ $x\\notin A\\cup B$ ですか？",
    options: [
      "A. $x\\notin A$ または $x\\notin B$",
      "B. $x\\notin A$ かつ $x\\notin B$",
      "C. $x\\in A$ かつ $x\\in B$",
      "D. $x\\in A^c$ または $x\\in B^c$",
    ],
    correctOption: 1,
    genericConcept: "和集合の外側は両方の集合の外側です。",
    genericSteps: [
      "ド・モルガンの法則を使います。",
      "$x\\notin A$かつ$x\\notin B$です。",
    ],
  },
  {
    category: "HOTS複合",
    question:
      "200人の学校で、数学80人、理科70人、社会60人、対ごとの共通部分30、25、20、3つの共通部分10人です。正しい記述はどれですか？",
    options: [
      "A. (1),(2),(3),(4)",
      "B. (1),(2),(3)",
      "C. (2),(3),(4)",
      "D. (1)と(4)",
    ],
    correctOption: 0,
    genericConcept: "包除原理ですべての記述を確認します。",
    genericSteps: ["和集合を求めます。", "片方だけと外側を求めます。"],
    statements: [
      { text: "$n(M\\cup I\\cup IS)=145$", isCorrect: true },
      { text: "すべてのクラブの外 $=55$", isCorrect: true },
      { text: "数学だけ $=40$", isCorrect: true },
      { text: "$n(I\\cap IS)-n(M\\cap I\\cap IS)=15$", isCorrect: true },
    ],
  },
]);

const hardZhCN = createHardQuestionSet([
  {
    category: "HOTS",
    question:
      "100名学生中，60人喜欢物理，55人喜欢化学，45人喜欢生物，物理和化学25人，化学和生物20人，物理和生物15人，三科都喜欢10人。三科都不喜欢的有多少人？",
    options: ["A. 0人", "B. 5人", "C. 10人", "D. 15人"],
    correctOption: 2,
    genericConcept: "使用三个集合的容斥原理。",
    genericSteps: ["相加三个总数并减去两两交集。", "再加上三重交集。"],
  },
  {
    category: "HOTS",
    question:
      "已知 $n(A)=3n(B)$、$n(A\\cap B)=n(B)$、$n(A\\cup B)=40$，求 $n(A)$。",
    options: ["A. 20", "B. 25", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "使用容斥原理。",
    genericSteps: [
      "写出 $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$。",
      "代入 $n(A)=3n(B)$ 和 $n(A\\cap B)=n(B)$。",
    ],
  },
  {
    category: "TKA",
    question:
      "一个120人的俱乐部中，70人喜欢游泳，65人喜欢网球，55人喜欢羽毛球；每两个项目的交集都是30人，三项交集是15人。三个都不喜欢的有多少人？",
    options: ["A. 5人", "B. 10人", "C. 15人", "D. 20人"],
    correctOption: 0,
    genericConcept: "使用三个集合的容斥原理。",
    genericSteps: ["求并集。", "用120减去并集。"],
  },
  {
    category: "HOTS",
    question: "设A是素数，B是奇数，$S=\\{1,\\ldots,20\\}$。求 $n(A-B)$。",
    options: ["A. 0", "B. 1", "C. 2", "D. 3"],
    correctOption: 1,
    genericConcept: "只有素数2不属于B。",
    genericSteps: ["列出A和B。", "从A中去掉B。"],
  },
  {
    category: "ANBK HOTS",
    question: "若 $P(A)$ 是幂集且 $n(P(A))=64$，求 $n(A)$。",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 2,
    genericConcept: "幂集有 $2^{n(A)}$ 个元素。",
    genericSteps: ["写成 $64=2^{n(A)}$。", "使用 $64=2^6$。"],
  },
  {
    category: "数学素养",
    question:
      "一个电商调查500名用户：320人购买电子设备，280人购买服装，160人两者都购买。至少购买一种的比例是多少？",
    options: ["A. 80%", "B. 85%", "C. 88%", "D. 90%"],
    correctOption: 2,
    genericConcept: "先求并集，再换算为百分比。",
    genericSteps: ["计算 $320+280-160$。", "用并集除以500再乘100%。"],
  },
  {
    category: "HOTS",
    question: "若 $A=\\{1,2,\\ldots,n\\}$ 且 $n(P(A))=128$，求A所有元素之和。",
    options: ["A. 21", "B. 28", "C. 36", "D. 45"],
    correctOption: 1,
    genericConcept: "由 $n(P(A))=2^{n(A)}$ 求$n(A)$。",
    genericSteps: ["解 $128=2^{n(A)}$。", "计算 $1+2+\\cdots+7$。"],
  },
  {
    category: "TKA",
    question:
      "调查90名学生：阅读M、音乐Mu、运动O，任意两项交集分别为20、18、15，三项交集为8。三项都不喜欢的有多少人？",
    options: ["A. 2人", "B. 4人", "C. 6人", "D. 8人"],
    correctOption: 2,
    genericConcept: "使用三个集合的容斥原理。",
    genericSteps: ["计算并集。", "用90减去并集。"],
  },
  {
    category: "HOTS",
    question:
      "若 $n(A\\triangle B)=20$、$n(A\\cap B)=8$、$n(A)=n(B)$，求 $n(A)$。",
    options: ["A. 14", "B. 16", "C. 18", "D. 20"],
    correctOption: 2,
    genericConcept: "使用 $n(A\\triangle B)=n(A)+n(B)-2n(A\\cap B)$。",
    genericSteps: ["代入 $n(A)=n(B)$。", "解 $20=2n(A)-16$。"],
  },
  {
    category: "分析HOTS",
    question:
      "150名受访者中：$n(A)=90$、$n(B)=80$、$n(C)=70$，两两交集为40、35、30，三重交集为20。恰好喜欢一个类别的有多少人？",
    options: ["A. 90人", "B. 60人", "C. 65人", "D. 70人"],
    correctOption: 0,
    genericConcept: "统计只属于A、只属于B、只属于C的人。",
    genericSteps: ["计算三个只属于单一集合的区域。", "将三个结果相加。"],
  },
  {
    category: "ANBK HOTS",
    question:
      "产品X、Y、Z的调查总数分别为120、100、80，两两交集为50、40、35，三项交集为20。至少使用一种的有多少人？",
    options: ["A. 195人", "B. 200人", "C. 185人", "D. 175人"],
    correctOption: 0,
    genericConcept: "使用三个集合的容斥原理。",
    genericSteps: ["相加三个总数。", "减去两两交集，再加三重交集。"],
  },
  {
    category: "TKA",
    question:
      "全集U中，$n(U)=100$、$n(A)=40$、$n(B)=35$、$n(A'\\cap B')=30$，求 $n(A\\cap B)$。",
    options: ["A. 3", "B. 5", "C. 7", "D. 9"],
    correctOption: 1,
    genericConcept: "使用补集和容斥原理。",
    genericSteps: [
      "求 $n(A\\cup B)=100-30$。",
      "解 $n(A\\cap B)=40+35-n(A\\cup B)$。",
    ],
  },
  {
    category: "HOTS",
    question: "A有5个元素，B有4个元素，$n(A\\cap B)$ 有多少个可能值？",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "交集从0到min(5,4)。",
    genericSteps: ["列出0、1、2、3、4。", "共有5个值。"],
  },
  {
    category: "数学素养",
    question:
      "超市购买调查：蔬菜60%、水果55%、肉40%；两两重叠20%，三者重叠10%。三者都不买的比例是多少？",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 0,
    genericConcept: "用100%减去并集。",
    genericSteps: ["使用三个集合的容斥原理。", "用100%减去并集百分比。"],
  },
  {
    category: "HOTS",
    question:
      "若 $A,B\\subseteq S$，$n(S)=n$、$n(A)=a$、$n(B)=b$、$A\\cap B=\\emptyset$，求 $n(A'\\cap B)$。",
    options: ["A. $n-a-b$", "B. $b$", "C. $a-b$", "D. $n-a$"],
    correctOption: 1,
    genericConcept: "互不相交的B完全位于A'中。",
    genericSteps: ["确认 $A\\cap B=\\emptyset$。", "得出 $A'\\cap B=B$。"],
  },
  {
    category: "HOTS TKA",
    question:
      "全班每位学生至少学习英语、汉语、日语中的一种。已知人数和两两交集及总人数40，求 $n(I\\cap M\\cap J)$。",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "并集为40。",
    genericSteps: ["使用三个集合的容斥原理。", "解出三重交集。"],
  },
  {
    category: "ANBK",
    question:
      "200名居民中，80%有身份证，70%有家庭证，60%有医保卡，每两个证件的交集为40%，三证交集为25%。三证都没有的比例是多少？",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 2,
    genericConcept: "使用容斥原理并从100%中减去。",
    genericSteps: ["计算并集百分比。", "用100%减去并集。"],
  },
  {
    category: "HOTS MCMA",
    question:
      "已知 $A=\\{1,2,3,4,5\\}$，$B=\\{x\\mid x^2\\leq16,x\\in\\mathbb N\\}$，$S=\\{1,\\ldots,10\\}$，哪些说法正确？",
    options: [
      "A. 只有(1)",
      "B. (1)、(2)、(3)",
      "C. (3)和(4)",
      "D. (1)、(2)、(3)、(4)",
    ],
    correctOption: 0,
    genericConcept: "B有4个元素且是A的子集。",
    genericSteps: ["检查交集和补集。", "检查对称差和子集关系。"],
    statements: [
      { text: "$A\\cap B=\\{1,2,3,4\\}$", isCorrect: true },
      { text: "$n(A\\triangle B)=2$", isCorrect: false },
      { text: "$n((A\\cup B)^c)=6$", isCorrect: false },
      { text: "$B\\subset A$", isCorrect: true },
    ],
  },
  {
    category: "HOTS分析",
    question: "判断以下关于集合的每个说法是对还是错。",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept: "使用集合基本性质和德摩根定律。",
    genericSteps: ["检查并集与交集关系。", "检查幂集和对称差性质。"],
    statements: [
      {
        text: "若$n(A\\cup B)=n(A)+n(B)$，则$A\\cap B=\\emptyset$。",
        isCorrect: true,
      },
      { text: "空集有0个子集。", isCorrect: false },
      { text: "$A\\triangle B=(A\\cup B)-(A\\cap B)$。", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "有4个两两互不相交的集合$A_1,A_2,A_3,A_4$，每个集合有n个元素。求并集元素数。",
    options: ["A. $n$", "B. $2n$", "C. $3n$", "D. $4n$"],
    correctOption: 3,
    genericConcept: "互不相交集合并集的基数等于各基数之和。",
    genericSteps: ["使用 $n(A_i\\cap A_j)=0$。", "将4个基数相加。"],
  },
  {
    category: "数学素养",
    question:
      "调查1000名居民：650人读报，580人看电视新闻，420人两者都做。哪个结论正确？",
    options: [
      "A. 多数只看电视",
      "B. 恰有190人两者都不做",
      "C. 只读报的人多于只看电视的人",
      "D. 所有人至少关注一种",
    ],
    correctOption: 1,
    genericConcept: "用1000减去并集。",
    genericSteps: ["求 $650+580-420$。", "用1000减去810。"],
  },
  {
    category: "HOTS",
    question: "已知 $n(A)=15$、$n(B)=12$，求 $n(A\\cup B)$ 的最大值。",
    options: ["A. 12", "B. 15", "C. 25", "D. 27"],
    correctOption: 3,
    genericConcept: "集合互不相交时并集最大。",
    genericSteps: ["令 $n(A\\cap B)=0$。", "计算 $15+12$。"],
  },
  {
    category: "HOTS MCMA TKA",
    question:
      "80名学生中，50人喜欢数学，45人喜欢科学，30人两者都喜欢，5人两者都不喜欢。哪些说法正确？",
    options: [
      "A. 只有(1)和(2)",
      "B. (1)、(2)、(3)",
      "C. 只有(2)和(4)",
      "D. (1)、(2)、(3)、(4)",
    ],
    correctOption: 3,
    genericConcept: "逐项验证维恩图区域。",
    genericSteps: ["求并集。", "减去重叠区域并换算百分比。"],
    statements: [
      { text: "$n(M\\cup I)=75$", isCorrect: true },
      { text: "只喜欢数学 $=20$", isCorrect: true },
      { text: "只喜欢科学 $=15$", isCorrect: true },
      { text: "至少喜欢一科 $=93{,}75\\%$", isCorrect: true },
    ],
  },
  {
    category: "HOTS",
    question: "对于集合A和B，何时 $x\\notin A\\cup B$ 成立？",
    options: [
      "A. $x\\notin A$或$x\\notin B$",
      "B. $x\\notin A$且$x\\notin B$",
      "C. $x\\in A$且$x\\in B$",
      "D. $x\\in A^c$或$x\\in B^c$",
    ],
    correctOption: 1,
    genericConcept: "不在并集中意味着不在两个集合中。",
    genericSteps: ["使用德摩根定律。", "得出$x\\notin A$且$x\\notin B$。"],
  },
  {
    category: "HOTS综合",
    question:
      "一所学校200名学生：80人参加数学，70人参加科学，60人参加社会，两个项目交集为30、25、20，三项交集为10。哪些说法正确？",
    options: [
      "A. (1)、(2)、(3)、(4)",
      "B. (1)、(2)、(3)",
      "C. (2)、(3)、(4)",
      "D. (1)和(4)",
    ],
    correctOption: 0,
    genericConcept: "使用容斥原理逐项验证。",
    genericSteps: ["求并集。", "求只参加一项和外部人数。"],
    statements: [
      { text: "$n(M\\cup I\\cup IS)=145$", isCorrect: true },
      { text: "不参加任何社团 $=55$", isCorrect: true },
      { text: "只参加数学 $=40$", isCorrect: true },
      { text: "$n(I\\cap IS)-n(M\\cap I\\cap IS)=15$", isCorrect: true },
    ],
  },
]);

const hardRu = createHardQuestionSet([
  {
    category: "HOTS",
    question:
      "Из 100 учеников 60 любят физику, 55 химию, 45 биологию, 25 любят физику и химию, 20 химию и биологию, 15 физику и биологию, 10 все три предмета. Сколько не любят ни один?",
    options: [
      "A. 0 учеников",
      "B. 5 учеников",
      "C. 10 учеников",
      "D. 15 учеников",
    ],
    correctOption: 2,
    genericConcept:
      "Используйте принцип включений-исключений для трёх множеств.",
    genericSteps: [
      "Сложите три числа и вычтите попарные пересечения.",
      "Прибавьте тройное пересечение.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Дано $n(A)=3n(B)$, $n(A\\cap B)=n(B)$ и $n(A\\cup B)=40$. Найдите $n(A)$.",
    options: ["A. 20", "B. 25", "C. 30", "D. 35"],
    correctOption: 2,
    genericConcept: "Используйте принцип включений-исключений.",
    genericSteps: [
      "Запишите $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.",
      "Подставьте $n(A)=3n(B)$ и $n(A\\cap B)=n(B)$.",
    ],
  },
  {
    category: "TKA",
    question:
      "В клубе из 120 человек 70 любят плавание, 65 теннис, 55 бадминтон; каждое попарное пересечение содержит 30, тройное пересечение 15. Сколько не любят ни один вид?",
    options: [
      "A. 5 человек",
      "B. 10 человек",
      "C. 15 человек",
      "D. 20 человек",
    ],
    correctOption: 0,
    genericConcept: "Используйте принцип включений-исключений.",
    genericSteps: ["Найдите объединение.", "Вычтите объединение из 120."],
  },
  {
    category: "HOTS",
    question:
      "Пусть A — простые числа, B — нечётные числа в $S=\\{1,\\ldots,20\\}$. Найдите $n(A-B)$.",
    options: ["A. 0", "B. 1", "C. 2", "D. 3"],
    correctOption: 1,
    genericConcept: "Только простое число 2 не является нечётным.",
    genericSteps: ["Перечислите A и B.", "Удалите B из A."],
  },
  {
    category: "ANBK HOTS",
    question:
      "Если $P(A)$ — булеан множества A и $n(P(A))=64$, найдите $n(A)$.",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 2,
    genericConcept: "Булеан содержит $2^{n(A)}$ элементов.",
    genericSteps: ["Запишите $64=2^{n(A)}$.", "Используйте $64=2^6$."],
  },
  {
    category: "Математическая грамотность",
    question:
      "Сервис опросил 500 пользователей: 320 купили технику, 280 одежду, 160 оба вида. Какой процент купил хотя бы одну категорию?",
    options: ["A. 80%", "B. 85%", "C. 88%", "D. 90%"],
    correctOption: 2,
    genericConcept: "Найдите объединение и переведите в проценты.",
    genericSteps: [
      "Вычислите $320+280-160$.",
      "Разделите объединение на 500 и умножьте на 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Если $A=\\{1,2,\\ldots,n\\}$ и $n(P(A))=128$, найдите сумму всех элементов A.",
    options: ["A. 21", "B. 28", "C. 36", "D. 45"],
    correctOption: 1,
    genericConcept: "Найдите $n(A)$ из $n(P(A))=2^{n(A)}$.",
    genericSteps: ["Решите $128=2^{n(A)}$.", "Вычислите $1+2+\\cdots+7$."],
  },
  {
    category: "TKA",
    question:
      "Опрос 90 учеников: чтение M, музыка Mu и спорт O, попарные пересечения 20,18,15, тройное пересечение 8. Сколько не любят ни одно?",
    options: ["A. 2 ученика", "B. 4 ученика", "C. 6 учеников", "D. 8 учеников"],
    correctOption: 2,
    genericConcept: "Используйте принцип включений-исключений.",
    genericSteps: ["Вычислите объединение.", "Вычтите объединение из 90."],
  },
  {
    category: "HOTS",
    question:
      "Если $n(A\\triangle B)=20$, $n(A\\cap B)=8$ и $n(A)=n(B)$, найдите $n(A)$.",
    options: ["A. 14", "B. 16", "C. 18", "D. 20"],
    correctOption: 2,
    genericConcept: "Используйте $n(A\\triangle B)=n(A)+n(B)-2n(A\\cap B)$.",
    genericSteps: ["Подставьте $n(A)=n(B)$.", "Решите $20=2n(A)-16$."],
  },
  {
    category: "Аналитический HOTS",
    question:
      "Из 150 респондентов $n(A)=90$, $n(B)=80$, $n(C)=70$, попарные пересечения 40,35,30, тройное пересечение 20. Сколько любят ровно одну категорию?",
    options: [
      "A. 90 человек",
      "B. 60 человек",
      "C. 65 человек",
      "D. 70 человек",
    ],
    correctOption: 0,
    genericConcept: "Посчитайте только-A, только-B и только-C.",
    genericSteps: [
      "Вычислите каждую область только для одной категории.",
      "Сложите три результата.",
    ],
  },
  {
    category: "ANBK HOTS",
    question:
      "Для продуктов X,Y,Z данные равны 120,100,80; попарные пересечения 50,40,35; тройное пересечение 20. Сколько используют хотя бы один?",
    options: [
      "A. 195 человек",
      "B. 200 человек",
      "C. 185 человек",
      "D. 175 человек",
    ],
    correctOption: 0,
    genericConcept: "Используйте принцип включений-исключений.",
    genericSteps: [
      "Сложите три числа.",
      "Вычтите попарные пересечения и прибавьте тройное пересечение.",
    ],
  },
  {
    category: "TKA",
    question:
      "В универсуме U $n(U)=100$, $n(A)=40$, $n(B)=35$, $n(A'\\cap B')=30$. Найдите $n(A\\cap B)$.",
    options: ["A. 3", "B. 5", "C. 7", "D. 9"],
    correctOption: 1,
    genericConcept: "Используйте дополнения и принцип включений-исключений.",
    genericSteps: [
      "Найдите $n(A\\cup B)=100-30$.",
      "Решите $n(A\\cap B)=40+35-n(A\\cup B)$.",
    ],
  },
  {
    category: "HOTS",
    question:
      "У A 5 элементов, у B 4. Сколько возможных значений может принимать $n(A\\cap B)$?",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    correctOption: 1,
    genericConcept: "Пересечение принимает значения от 0 до min(5,4).",
    genericSteps: ["Перечислите 0,1,2,3,4.", "Получится пять значений."],
  },
  {
    category: "Грамотность",
    question:
      "При опросе покупок 60% выбирают овощи, 55% фрукты, 40% мясо; попарные пересечения равны 20%, тройное пересечение 10%. Какой процент ничего не покупает?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 0,
    genericConcept: "Вычтите объединение из 100%.",
    genericSteps: [
      "Используйте принцип включений-исключений.",
      "Вычтите процент объединения из 100%.",
    ],
  },
  {
    category: "HOTS",
    question:
      "Если $A,B\\subseteq S$, $n(S)=n$, $n(A)=a$, $n(B)=b$ и $A\\cap B=\\emptyset$, найдите $n(A'\\cap B)$.",
    options: ["A. $n-a-b$", "B. $b$", "C. $a-b$", "D. $n-a$"],
    correctOption: 1,
    genericConcept: "Непересекающееся B полностью лежит в $A'$.",
    genericSteps: [
      "Проверьте $A\\cap B=\\emptyset$.",
      "Сделайте вывод $A'\\cap B=B$.",
    ],
  },
  {
    category: "HOTS TKA",
    question:
      "Все ученики класса изучают хотя бы один из трёх языков. Даны числа и попарные пересечения, а всего 40 учеников. Найдите $n(I\\cap M\\cap J)$.",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    correctOption: 0,
    genericConcept: "Объединение равно 40.",
    genericSteps: [
      "Используйте принцип для трёх множеств.",
      "Решите для тройного пересечения.",
    ],
  },
  {
    category: "ANBK",
    question:
      "Среди 200 жителей 80% имеют удостоверение, 70% семейную карту, 60% медицинскую карту; попарные пересечения 40%, тройное пересечение 25%. Какой процент не имеет ни одного?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    correctOption: 2,
    genericConcept:
      "Используйте принцип включений-исключений и вычтите из 100%.",
    genericSteps: ["Вычислите процент объединения.", "Вычтите его из 100%."],
  },
  {
    category: "HOTS MCMA",
    question:
      "Даны $A=\\{1,2,3,4,5\\}$, $B=\\{x\\mid x^2\\leq16,x\\in\\mathbb N\\}$ и $S=\\{1,\\ldots,10\\}$. Какие утверждения верны?",
    options: [
      "A. Только (1)",
      "B. (1),(2),(3)",
      "C. (3) и (4)",
      "D. (1),(2),(3),(4)",
    ],
    correctOption: 0,
    genericConcept: "У B 4 элемента и оно является подмножеством A.",
    genericSteps: [
      "Проверьте пересечение и дополнение.",
      "Проверьте симметрическую разность и подмножество.",
    ],
    statements: [
      { text: "$A\\cap B=\\{1,2,3,4\\}$", isCorrect: true },
      { text: "$n(A\\triangle B)=2$", isCorrect: false },
      { text: "$n((A\\cup B)^c)=6$", isCorrect: false },
      { text: "$B\\subset A$", isCorrect: true },
    ],
  },
  {
    category: "Аналитический HOTS",
    question: "Определите, верно или неверно каждое утверждение о множествах.",
    options: ["A", "B", "C", "D"],
    correctOption: 0,
    genericConcept:
      "Используйте основные свойства множеств и закон де Моргана.",
    genericSteps: [
      "Проверьте связь объединения и пересечения.",
      "Проверьте булеан и симметрическую разность.",
    ],
    statements: [
      {
        text: "Если $n(A\\cup B)=n(A)+n(B)$, то $A\\cap B=\\emptyset$.",
        isCorrect: true,
      },
      { text: "У пустого множества 0 подмножеств.", isCorrect: false },
      { text: "$A\\triangle B=(A\\cup B)-(A\\cap B)$.", isCorrect: true },
    ],
  },
  {
    category: "TKA",
    question:
      "Четыре попарно непересекающихся множества $A_1,A_2,A_3,A_4$ имеют по n элементов. Найдите мощность их объединения.",
    options: ["A. $n$", "B. $2n$", "C. $3n$", "D. $4n$"],
    correctOption: 3,
    genericConcept:
      "Мощность непересекающегося объединения равна сумме мощностей.",
    genericSteps: [
      "Используйте $n(A_i\\cap A_j)=0$.",
      "Сложите четыре мощности.",
    ],
  },
  {
    category: "Грамотность",
    question:
      "В опросе 1000 жителей 650 читают газету и 580 смотрят ТВ-новости, 420 делают и то и другое. Какой вывод верен?",
    options: [
      "A. Большинство смотрит только ТВ",
      "B. Ровно 190 не следят ни за одним источником",
      "C. Газету читают больше только-с читателей",
      "D. Все используют хотя бы один источник",
    ],
    correctOption: 1,
    genericConcept: "Вычтите объединение из 1000.",
    genericSteps: ["Найдите $650+580-420$.", "Вычтите 810 из 1000."],
  },
  {
    category: "HOTS",
    question:
      "Дано $n(A)=15$ и $n(B)=12$. Какова максимальная мощность $n(A\\cup B)$?",
    options: ["A. 12", "B. 15", "C. 25", "D. 27"],
    correctOption: 3,
    genericConcept: "Максимум достигается при непересекающихся множествах.",
    genericSteps: ["Положите $n(A\\cap B)=0$.", "Вычислите $15+12$."],
  },
  {
    category: "HOTS MCMA TKA",
    question:
      "Из 80 учеников 50 любят математику, 45 естественные науки, 30 любят оба предмета и 5 не любят ни один. Какие утверждения верны?",
    options: [
      "A. Только (1) и (2)",
      "B. (1),(2),(3)",
      "C. Только (2) и (4)",
      "D. (1),(2),(3),(4)",
    ],
    correctOption: 3,
    genericConcept: "Проверьте каждую область диаграммы Венна.",
    genericSteps: [
      "Найдите объединение.",
      "Вычтите пересечения и переведите в проценты.",
    ],
    statements: [
      { text: "$n(M\\cup I)=75$", isCorrect: true },
      { text: "Только математика $=20$", isCorrect: true },
      { text: "Только естественные науки $=15$", isCorrect: true },
      { text: "Хотя бы один предмет $=93{,}75\\%$", isCorrect: true },
    ],
  },
  {
    category: "HOTS",
    question: "Для множеств A и B, когда истинно $x\\notin A\\cup B$?",
    options: [
      "A. $x\\notin A$ или $x\\notin B$",
      "B. $x\\notin A$ и $x\\notin B$",
      "C. $x\\in A$ и $x\\in B$",
      "D. $x\\in A^c$ или $x\\in B^c$",
    ],
    correctOption: 1,
    genericConcept: "Вне объединения означает вне обоих множеств.",
    genericSteps: [
      "Используйте закон де Моргана.",
      "Получается $x\\notin A$ и $x\\notin B$.",
    ],
  },
  {
    category: "HOTS Combined",
    question:
      "В школе 200 учеников: 80 участвуют в математике, 70 в естественных науках, 60 в обществознании, попарные пересечения 30,25,20, тройное пересечение 10. Какие утверждения верны?",
    options: [
      "A. (1),(2),(3),(4)",
      "B. (1),(2),(3)",
      "C. (2),(3),(4)",
      "D. (1) и (4)",
    ],
    correctOption: 0,
    genericConcept: "Проверьте все утверждения принципом включений-исключений.",
    genericSteps: [
      "Найдите объединение.",
      "Найдите только-регионы и внешнюю область.",
    ],
    statements: [
      { text: "$n(M\\cup I\\cup IS)=145$", isCorrect: true },
      { text: "Вне всех кружков $=55$", isCorrect: true },
      { text: "Только математика $=40$", isCorrect: true },
      { text: "$n(I\\cap IS)-n(M\\cap I\\cap IS)=15$", isCorrect: true },
    ],
  },
]);

export const HIMPUNAN_HARD_QUESTIONS = {
  id: easyId,
  en: hardEn,
  "ms-MY": hardMsMY,
  ja: hardJa,
  "zh-CN": hardZhCN,
  ru: hardRu,
} satisfies Record<Language, Record<number, EasyQuestionTranslation>>;

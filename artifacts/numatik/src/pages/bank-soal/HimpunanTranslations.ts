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

export const HIMPUNAN_EASY_QUESTIONS = {
  id: easyId,
  en: easyEn,
  "ms-MY": easyMsMY,
  ja: easyJa,
  "zh-CN": easyZhCN,
  ru: easyRu,
} satisfies Record<Language, Record<number, EasyQuestionTranslation>>;

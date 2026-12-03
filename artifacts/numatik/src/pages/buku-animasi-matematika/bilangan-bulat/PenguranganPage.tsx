import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Calculator, Target, Sparkles, List } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

const idVisual = {
  numberLine: { negative: "← negatif", positive: "positif →" },
  concept: {
    stepForward: (step: number, from: number, to: number) => `Langkah +${step} · dari ${from} ke ${to}`,
    reachFive: "Sudah di 5 · sekarang ubah: −3 → +(−3), mundur 3 langkah...",
    applyRule: "Menerapkan konsep: 5 − 3 = 5 + (−3)...",
    stepBackward: (step: number, from: number, to: number) => `Langkah −${step} · dari ${from} ke ${to}`,
    right: "KANAN →",
    rightNote: "(tambah positif)",
    left: "← KIRI",
    leftNote: "(kurangi / tambah negatif)",
    phaseRight: "0 + 5 → bergerak ke kanan",
    phaseLeft: "5 − 3 = 5 + (−3) → mundur ke kiri",
  },
  exampleOne: {
    ready: "Siap...",
    stepForward: (step: number, from: number, to: number) => `Langkah +${step} · dari ${from} ke ${to}`,
    reachSix: "Sudah di 6 · sekarang mundur −4...",
    stepBackward: (step: number, from: number, to: number) => `Langkah −${step} · dari ${from} ke ${to}`,
    result: "Hasil: 6 − 4 = 2  ✓",
  },
  calculator: {
    header: "Kalkulator Interaktif Pengurangan – Garis Bilangan",
    num1: "Bilangan ke-1",
    num2: "Bilangan ke-2",
    result: "Hasil",
    enterNumbers: "Masukkan angka untuk melihat garis bilangan",
    enterSecond: (a: number) => `Titik merah = ${a} · masukkan bilangan ke-2`,
    ready: "Siap! Klik Operasikan untuk melihat animasi busur",
    stepping: (current: number, total: number) => `Melangkah... ${current} dari ${total} langkah`,
    hintPositive: (steps: number) => `Mengurangi bilangan positif → busur merah bergerak ke KIRI sejauh ${steps} langkah`,
    hintNegative: (steps: number) => `Mengurangi bilangan negatif → busur hijau bergerak ke KANAN sejauh ${steps} langkah (min-min = plus!)`,
    hintZero: "Mengurangi nol → posisi tidak berubah",
    animating: "⏳ Animasi berjalan...",
    repeat: "🔄 Ulangi",
    operate: "🚀 Operasikan",
    reset: "Atur Ulang",
    start: (a: number) => `mulai (${a})`,
  },
};
type VisualT = typeof idVisual;

const enVisual: VisualT = {
  numberLine: { negative: "← negative", positive: "positive →" },
  concept: {
    stepForward: (step, from, to) => `Step +${step} · from ${from} to ${to}`,
    reachFive: "Now at 5 · converting: −3 → +(−3), stepping back 3...",
    applyRule: "Applying concept: 5 − 3 = 5 + (−3)...",
    stepBackward: (step, from, to) => `Step −${step} · from ${from} to ${to}`,
    right: "RIGHT →",
    rightNote: "(add positive)",
    left: "← LEFT",
    leftNote: "(subtract / add negative)",
    phaseRight: "0 + 5 → move right",
    phaseLeft: "5 − 3 = 5 + (−3) → step back left",
  },
  exampleOne: {
    ready: "Ready...",
    stepForward: (step, from, to) => `Step +${step} · from ${from} to ${to}`,
    reachSix: "At 6 · now stepping back −4...",
    stepBackward: (step, from, to) => `Step −${step} · from ${from} to ${to}`,
    result: "Result: 6 − 4 = 2  ✓",
  },
  calculator: {
    header: "Interactive Subtraction Calculator – Number Line",
    num1: "Number 1",
    num2: "Number 2",
    result: "Result",
    enterNumbers: "Enter numbers to see the number line",
    enterSecond: (a) => `Red dot = ${a} · enter the second number`,
    ready: "Ready! Click Operate to see the arc animation",
    stepping: (current, total) => `Stepping... ${current} of ${total} step(s)`,
    hintPositive: (steps) => `Subtracting a positive → red arcs move LEFT by ${steps} step(s)`,
    hintNegative: (steps) => `Subtracting a negative → green arcs move RIGHT by ${steps} step(s) (minus-minus = plus!)`,
    hintZero: "Subtracting zero → position unchanged",
    animating: "⏳ Animating...",
    repeat: "🔄 Repeat",
    operate: "🚀 Operate",
    reset: "Reset",
    start: (a) => `start (${a})`,
  },
};

const msMYVisual: VisualT = {
  numberLine: { negative: "← negatif", positive: "positif →" },
  concept: {
    stepForward: (step, from, to) => `Langkah +${step} · dari ${from} ke ${to}`,
    reachFive: "Berada di 5 · tukar: −3 → +(−3), undur 3 langkah...",
    applyRule: "Gunakan konsep: 5 − 3 = 5 + (−3)...",
    stepBackward: (step, from, to) => `Langkah −${step} · dari ${from} ke ${to}`,
    right: "KANAN →",
    rightNote: "(tambah nombor positif)",
    left: "← KIRI",
    leftNote: "(tolak / tambah nombor negatif)",
    phaseRight: "0 + 5 → bergerak ke kanan",
    phaseLeft: "5 − 3 = 5 + (−3) → undur ke kiri",
  },
  exampleOne: {
    ready: "Sedia...",
    stepForward: (step, from, to) => `Langkah +${step} · dari ${from} ke ${to}`,
    reachSix: "Berada di 6 · sekarang undur −4...",
    stepBackward: (step, from, to) => `Langkah −${step} · dari ${from} ke ${to}`,
    result: "Hasil: 6 − 4 = 2  ✓",
  },
  calculator: {
    header: "Kalkulator Interaktif Operasi Tolak – Garis Nombor",
    num1: "Nombor 1",
    num2: "Nombor 2",
    result: "Hasil",
    enterNumbers: "Masukkan nombor untuk melihat garis nombor",
    enterSecond: (a) => `Titik merah = ${a} · masukkan nombor kedua`,
    ready: "Sedia! Klik Operasikan untuk melihat animasi lengkok",
    stepping: (current, total) => `Melangkah... ${current} daripada ${total} langkah`,
    hintPositive: (steps) => `Menolak nombor positif → lengkok merah bergerak ke KIRI sebanyak ${steps} langkah`,
    hintNegative: (steps) => `Menolak nombor negatif → lengkok hijau bergerak ke KANAN sebanyak ${steps} langkah (tolak negatif = tambah!)`,
    hintZero: "Menolak sifar → kedudukan tidak berubah",
    animating: "⏳ Animasi sedang berjalan...",
    repeat: "🔄 Ulang",
    operate: "🚀 Operasikan",
    reset: "Tetapkan Semula",
    start: (a) => `mula (${a})`,
  },
};

const jaVisual: VisualT = {
  numberLine: { negative: "← 負の数", positive: "正の数 →" },
  concept: {
    stepForward: (step, from, to) => `ステップ +${step} · ${from} から ${to} へ`,
    reachFive: "5 に到達 · −3 を +(−3) に変換して、3 戻ります...",
    applyRule: "考え方を適用：5 − 3 = 5 + (−3)...",
    stepBackward: (step, from, to) => `ステップ −${step} · ${from} から ${to} へ`,
    right: "右 →",
    rightNote: "（正の数を足す）",
    left: "← 左",
    leftNote: "（引く／負の数を足す）",
    phaseRight: "0 + 5 → 右へ移動",
    phaseLeft: "5 − 3 = 5 + (−3) → 左へ戻る",
  },
  exampleOne: {
    ready: "準備完了...",
    stepForward: (step, from, to) => `ステップ +${step} · ${from} から ${to} へ`,
    reachSix: "6 に到達 · −4 戻ります...",
    stepBackward: (step, from, to) => `ステップ −${step} · ${from} から ${to} へ`,
    result: "結果：6 − 4 = 2  ✓",
  },
  calculator: {
    header: "引き算インタラクティブ計算機 – 数直線",
    num1: "数 1",
    num2: "数 2",
    result: "結果",
    enterNumbers: "数直線を表示するには数を入力してください",
    enterSecond: (a) => `赤い点 = ${a} · 2番目の数を入力`,
    ready: "準備完了！「計算」をクリックして弧のアニメーションを見ましょう",
    stepping: (current, total) => `移動中... ${total} ステップ中 ${current}`,
    hintPositive: (steps) => `正の数を引く → 赤い弧が左に ${steps} ステップ移動`,
    hintNegative: (steps) => `負の数を引く → 緑の弧が右に ${steps} ステップ移動（マイナスを引くとプラス！）`,
    hintZero: "0を引く → 位置は変わりません",
    animating: "⏳ アニメーション中...",
    repeat: "🔄 もう一度",
    operate: "🚀 計算する",
    reset: "リセット",
    start: (a) => `開始 (${a})`,
  },
};

const zhCNVisual: VisualT = {
  numberLine: { negative: "← 负数", positive: "正数 →" },
  concept: {
    stepForward: (step, from, to) => `第 ${step} 步 +${step} · 从 ${from} 到 ${to}`,
    reachFive: "到达 5 · 将 −3 转换为 +(−3)，向后退 3 步...",
    applyRule: "应用概念：5 − 3 = 5 + (−3)...",
    stepBackward: (step, from, to) => `第 ${step} 步 −${step} · 从 ${from} 到 ${to}`,
    right: "向右 →",
    rightNote: "（加正数）",
    left: "← 向左",
    leftNote: "（减去正数／加上负数）",
    phaseRight: "0 + 5 → 向右移动",
    phaseLeft: "5 − 3 = 5 + (−3) → 向左退回",
  },
  exampleOne: {
    ready: "准备就绪...",
    stepForward: (step, from, to) => `第 ${step} 步 +${step} · 从 ${from} 到 ${to}`,
    reachSix: "到达 6 · 现在向后退 −4...",
    stepBackward: (step, from, to) => `第 ${step} 步 −${step} · 从 ${from} 到 ${to}`,
    result: "结果：6 − 4 = 2  ✓",
  },
  calculator: {
    header: "交互式减法计算器 – 数轴",
    num1: "第一个数",
    num2: "第二个数",
    result: "结果",
    enterNumbers: "输入数字以查看数轴",
    enterSecond: (a) => `红点 = ${a} · 输入第二个数`,
    ready: "准备就绪！点击“计算”查看弧线动画",
    stepping: (current, total) => `移动中... 共 ${total} 步，当前第 ${current} 步`,
    hintPositive: (steps) => `减去正数 → 红色弧线向左移动 ${steps} 步`,
    hintNegative: (steps) => `减去负数 → 绿色弧线向右移动 ${steps} 步（减去负数等于加上正数！）`,
    hintZero: "减去零 → 位置不变",
    animating: "⏳ 动画播放中...",
    repeat: "🔄 重播",
    operate: "🚀 计算",
    reset: "重置",
    start: (a) => `起点 (${a})`,
  },
};

const ruVisual: VisualT = {
  numberLine: { negative: "← отрицательные", positive: "положительные →" },
  concept: {
    stepForward: (step, from, to) => `Шаг +${step} · от ${from} до ${to}`,
    reachFive: "Достигли 5 · заменяем −3 на +(−3), возвращаемся на 3 шага...",
    applyRule: "Применяем правило: 5 − 3 = 5 + (−3)...",
    stepBackward: (step, from, to) => `Шаг −${step} · от ${from} до ${to}`,
    right: "ВПРАВО →",
    rightNote: "(прибавить положительное число)",
    left: "← ВЛЕВО",
    leftNote: "(вычесть / прибавить отрицательное число)",
    phaseRight: "0 + 5 → движение вправо",
    phaseLeft: "5 − 3 = 5 + (−3) → шаг назад влево",
  },
  exampleOne: {
    ready: "Готово...",
    stepForward: (step, from, to) => `Шаг +${step} · от ${from} до ${to}`,
    reachSix: "Достигли 6 · теперь возвращаемся на −4...",
    stepBackward: (step, from, to) => `Шаг −${step} · от ${from} до ${to}`,
    result: "Результат: 6 − 4 = 2  ✓",
  },
  calculator: {
    header: "Интерактивный калькулятор вычитания — числовая прямая",
    num1: "Число 1",
    num2: "Число 2",
    result: "Результат",
    enterNumbers: "Введите числа, чтобы увидеть числовую прямую",
    enterSecond: (a) => `Красная точка = ${a} · введите второе число`,
    ready: "Готово! Нажмите «Вычислить», чтобы увидеть анимацию дуги",
    stepping: (current, total) => `Шаги: ${current} из ${total}`,
    hintPositive: (steps) => `Вычитание положительного числа → красные дуги влево (шагов: ${steps})`,
    hintNegative: (steps) => `Вычитание отрицательного числа → зелёные дуги вправо (шагов: ${steps}; минус на минус даёт плюс!)`,
    hintZero: "Вычитание нуля → положение не меняется",
    animating: "⏳ Выполняется анимация...",
    repeat: "🔄 Повторить",
    operate: "🚀 Вычислить",
    reset: "Сбросить",
    start: (a) => `начало (${a})`,
  },
};

const visualTranslations = {
  id: idVisual,
  en: enVisual,
  "ms-MY": msMYVisual,
  ja: jaVisual,
  "zh-CN": zhCNVisual,
  ru: ruVisual,
} satisfies Record<Language, VisualT>;

/* ── Garis Bilangan SVG statis (-5 sampai 5) ──────────────────────── */
const NumberLineSVG = ({ lightMode = false }: { lightMode?: boolean }) => {
  const { language } = useLanguage();
  const visual = pickLang(visualTranslations, language);
  const nums = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const cx = (n: number) => 300 + n * 50;
  const numFill = lightMode ? "var(--text-primary)" : "#FFE57F";
  const labelFill = lightMode ? "var(--text-secondary)" : "#FFD700";

  const negLabel = visual.numberLine.negative;
  const posLabel = visual.numberLine.positive;

  return (
    <svg viewBox="0 0 620 88" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="sub-arr-r" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
          <polygon points="0 0, 9 3.5, 0 7" fill="#FFD700" />
        </marker>
        <marker id="sub-arr-l" markerWidth="9" markerHeight="7" refX="1" refY="3.5" orient="auto-start-reverse">
          <polygon points="0 0, 9 3.5, 0 7" fill="#FFD700" />
        </marker>
      </defs>
      <line x1="14" y1="38" x2="606" y2="38"
        stroke="#FFD700" strokeWidth="2.5"
        markerEnd="url(#sub-arr-r)" markerStart="url(#sub-arr-l)" />
      <text x="7"   y="43" style={{ fill: labelFill }} fontSize="15" fontFamily="monospace" textAnchor="middle">…</text>
      <text x="613" y="43" style={{ fill: labelFill }} fontSize="15" fontFamily="monospace" textAnchor="middle">…</text>
      {nums.map(n => {
        const x = cx(n);
        const isZero = n === 0;
        return (
          <g key={n}>
            <line
              x1={x} y1={isZero ? 26 : 30}
              x2={x} y2={isZero ? 50 : 46}
              stroke="var(--text-primary)"
              strokeWidth={isZero ? 2.5 : 1.8}
            />
            <text
              x={x} y={66}
              textAnchor="middle"
              style={{ fill: isZero ? "var(--text-primary)" : numFill }}
              fontSize={isZero ? "14" : "12"}
              fontWeight={isZero ? "bold" : "normal"}
              fontFamily="monospace"
            >{n}</text>
          </g>
        );
      })}
      <text x="58"  y="83" style={{ fill: labelFill }} fontSize="10" fontFamily="sans-serif" opacity="0.65">{negLabel}</text>
      <text x="475" y="83" style={{ fill: labelFill }} fontSize="10" fontFamily="sans-serif" opacity="0.65">{posLabel}</text>
    </svg>
  );
};

/* ── Demo Konsep: a − b = a + (−b) ──────────────────────────────── */
const SubtractionConceptSVG = ({ lightMode = false }: { lightMode?: boolean }) => {
  const { language } = useLanguage();
  const visual = pickLang(visualTranslations, language);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const delay =
      step === 0  ? 700  :
      step === 6  ? 1800 :
      step === 7  ? 450  :
      step === 11 ? 2500 :
      step === 12 ? 600  :
      750;
    const t = setTimeout(() => setStep(s => (s >= 12 ? 0 : s + 1)), delay);
    return () => clearTimeout(t);
  }, [step]);

  const sp   = 52;
  const cx   = (n: number) => 320 + n * sp;
  const yA   = 72;
  const nums = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];

  const numGreen = step >= 1 && step <= 6 ? Math.min(step, 5) : 0;
  const numRed   = step >= 8 && step <= 11 ? Math.min(step - 7, 3) : 0;

  const showResult = step === 11 || step === 12;
  const isPhaseRight = step >= 1 && step <= 6;
  const isPhaseLeft  = step >= 8;

  const statusText =
    step === 0  ? "" :
    step <= 5   ? visual.concept.stepForward(step, step - 1, step) :
    step === 6  ? visual.concept.reachFive :
    step === 7  ? visual.concept.applyRule :
    step <= 10  ? visual.concept.stepBackward(step - 7, 5 - (step - 8), 4 - (step - 8)) :
    step === 11 ? "5 − 3 = 5 + (−3) = 2  ✓" :
    "";

  const statusColor =
    step === 11 ? "#67e8f9" :
    step >= 8   ? "#f87171" :
    step >= 1   ? "#4ade80" :
    "var(--text-primary)";

  const labelRight = visual.concept.right;
  const labelRightSub = visual.concept.rightNote;
  const labelLeft = visual.concept.left;
  const labelLeftSub = visual.concept.leftNote;
  const phaseRightLabel = visual.concept.phaseRight;
  const phaseLeftLabel = visual.concept.phaseLeft;
  const resultLabel = "5 − 3 = 2  ✓";

  return (
    <svg viewBox="0 0 640 152" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="sc-ar" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="#FFD700"/>
        </marker>
        <marker id="sc-al" markerWidth="8" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse">
          <polygon points="0 0,8 3,0 6" fill="#FFD700"/>
        </marker>
        <marker id="sc-g" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,7 2.5,0 5" fill="#4ade80"/>
        </marker>
        <marker id="sc-r" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,7 2.5,0 5" fill="#f87171"/>
        </marker>
      </defs>

      <text x="14" y="15" style={{ fill: lightMode ? "var(--text-secondary)" : "#4ade80" }} fontSize="10" fontFamily="sans-serif" fontWeight="bold">{labelRight}</text>
      <text x="14" y="27" style={{ fill: lightMode ? "var(--text-secondary)" : "#4ade80" }} fontSize="9"  fontFamily="sans-serif" opacity="0.8">{labelRightSub}</text>
      <text x="626" y="15" style={{ fill: lightMode ? "var(--text-secondary)" : "#f87171" }} fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="end">{labelLeft}</text>
      <text x="626" y="27" style={{ fill: lightMode ? "var(--text-secondary)" : "#f87171" }} fontSize="9"  fontFamily="sans-serif" opacity="0.8" textAnchor="end">{labelLeftSub}</text>

      {isPhaseRight && (
        <text x="320" y="22" textAnchor="middle" fill="#4ade8099" fontSize="11" fontFamily="sans-serif" fontWeight="bold">
          {phaseRightLabel}
        </text>
      )}
      {isPhaseLeft && !showResult && (
        <text x="320" y="22" textAnchor="middle" fill="#f8717199" fontSize="11" fontFamily="sans-serif" fontWeight="bold">
          {phaseLeftLabel}
        </text>
      )}
      {showResult && (
        <text x="320" y="22" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="sans-serif" fontWeight="bold">
          {resultLabel}
        </text>
      )}

      <line x1="12" y1={yA} x2="628" y2={yA}
        stroke="#FFD700" strokeWidth="2.5"
        markerEnd="url(#sc-ar)" markerStart="url(#sc-al)"/>

      <circle cx={cx(0)} cy={yA} r="5" fill="var(--text-primary)" opacity="0.9"/>

      {nums.map(n => {
        const x         = cx(n);
        const isZero    = n === 0;
        const isRes     = showResult && n === 2;
        const isMid     = step >= 6 && n === 5;
        const tickColor = isRes ? "#67e8f9" : isMid ? "#86efac" : isZero ? "var(--text-primary)" : "#FFD700";
        const txtColor  = isRes ? "#67e8f9" : isMid ? "#86efac" : isZero ? "var(--text-primary)" : (lightMode ? "var(--text-primary)" : "#FFE57F");
        const prominent = isZero || isRes || isMid;
        return (
          <g key={n}>
            <line
              x1={x} y1={prominent ? 60 : 65}
              x2={x} y2={prominent ? 84 : 79}
              stroke={tickColor} strokeWidth={prominent ? 2.5 : 1.8}
            />
            <text x={x} y={97} textAnchor="middle" fontFamily="monospace"
              fill={txtColor}
              fontSize={prominent ? "13" : "11"}
              fontWeight={prominent ? "bold" : "normal"}
            >{n}</text>
          </g>
        );
      })}

      {Array.from({length: numGreen}, (_, i) => {
        const x1 = cx(i), x2 = cx(i + 1), mx = (x1 + x2) / 2;
        return (
          <path key={`sg${i}`}
            d={`M ${x1},${yA} Q ${mx},${yA - 30} ${x2},${yA}`}
            fill="none" stroke="#4ade80" strokeWidth="2.2"
            markerEnd="url(#sc-g)"
          />
        );
      })}

      {Array.from({length: numRed}, (_, i) => {
        const x1 = cx(5 - i), x2 = cx(4 - i), mx = (x1 + x2) / 2;
        return (
          <path key={`sr${i}`}
            d={`M ${x1},${yA} Q ${mx},${yA + 30} ${x2},${yA}`}
            fill="none" stroke="#f87171" strokeWidth="2.2"
            markerEnd="url(#sc-r)"
          />
        );
      })}

      {showResult && (
        <circle cx={cx(2)} cy={yA} r="9" fill="none" stroke="#67e8f9" strokeWidth="2.5"/>
      )}

      {step >= 1 && step <= 5 && (
        <circle cx={cx(step)} cy={yA} r="5" fill="#4ade80"/>
      )}
      {step >= 8 && step <= 10 && (
        <circle cx={cx(5 - (step - 7))} cy={yA} r="5" fill="#f87171"/>
      )}

      {statusText && (
        <text x="320" y="136" textAnchor="middle" fontFamily="sans-serif"
          fontSize="11.5" fontWeight="bold" fill={statusColor}>
          {statusText}
        </text>
      )}
    </svg>
  );
};

/* ── Animasi bertahap contoh: 6 − 4 = 2 ──────────────────────────── */
const NumberLineContoh1SVG = () => {
  const { language } = useLanguage();
  const visual = pickLang(visualTranslations, language);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const delay =
      step === 0  ? 800  :
      step === 7  ? 1100 :
      step === 12 ? 2800 :
      750;
    const t = setTimeout(() => setStep(s => (s >= 12 ? 0 : s + 1)), delay);
    return () => clearTimeout(t);
  }, [step]);

  const sp   = 50;
  const cx   = (n: number) => 90 + n * sp;
  const yA   = 68;
  const nums = [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const numGreen   = Math.min(step, 6);
  const numRed     = Math.min(step >= 8 ? step - 7 : 0, 4);
  const showResult = step >= 12;

  const statusText =
    step === 0  ? visual.exampleOne.ready :
    step <= 6   ? visual.exampleOne.stepForward(step, step - 1, step) :
    step === 7  ? visual.exampleOne.reachSix :
    step <= 11  ? visual.exampleOne.stepBackward(step - 7, 6 - (step - 8), 5 - (step - 8)) :
    visual.exampleOne.result;

  const statusColor =
    step >= 12 ? "#67e8f9" :
    step >= 8  ? "#f87171" :
    "#4ade80";

  return (
    <svg viewBox="0 0 640 136" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="nc1-ar" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="#FFD700"/>
        </marker>
        <marker id="nc1-al" markerWidth="8" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse">
          <polygon points="0 0,8 3,0 6" fill="#FFD700"/>
        </marker>
        <marker id="nc1-g" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,7 2.5,0 5" fill="#4ade80"/>
        </marker>
        <marker id="nc1-r" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,7 2.5,0 5" fill="#f87171"/>
        </marker>
      </defs>

      <line x1="12" y1={yA} x2="628" y2={yA}
        stroke="#FFD700" strokeWidth="2.5"
        markerEnd="url(#nc1-ar)" markerStart="url(#nc1-al)"/>

      {nums.map(n => {
        const x      = cx(n);
        const isZero = n === 0;
        const isKey  = n === 2 || n === 6;
        const tickClr = n === 2 && showResult ? "#67e8f9"
                       : n === 6 && step >= 7  ? "#86efac"
                       : isZero               ? "var(--text-primary)"
                       :                        "#FFD700";
        const txtClr  = n === 2 && showResult ? "#67e8f9"
                       : n === 6 && step >= 7  ? "#86efac"
                       : isZero               ? "var(--text-primary)"
                       :                        "#FFE57F";
        return (
          <g key={n}>
            <line
              x1={x} y1={isZero || isKey ? 57 : 62}
              x2={x} y2={isZero || isKey ? 79 : 74}
              stroke={tickClr} strokeWidth={isZero || isKey ? 2.5 : 1.8}
            />
            <text x={x} y={93} textAnchor="middle" fontFamily="monospace"
              fill={txtClr}
              fontSize={isZero || isKey ? "13" : "11"}
              fontWeight={isZero || isKey ? "bold" : "normal"}
            >{n}</text>
          </g>
        );
      })}

      {Array.from({length: numGreen}, (_, i) => {
        const x1 = cx(i), x2 = cx(i + 1), mx = (x1 + x2) / 2;
        return (
          <path key={`cg${i}`}
            d={`M ${x1},${yA} Q ${mx},${yA - 26} ${x2},${yA}`}
            fill="none" stroke="#4ade80" strokeWidth="2.2"
            markerEnd="url(#nc1-g)"
          />
        );
      })}

      {Array.from({length: numRed}, (_, i) => {
        const x1 = cx(6 - i), x2 = cx(5 - i), mx = (x1 + x2) / 2;
        return (
          <path key={`cr${i}`}
            d={`M ${x1},${yA} Q ${mx},${yA + 26} ${x2},${yA}`}
            fill="none" stroke="#f87171" strokeWidth="2.2"
            markerEnd="url(#nc1-r)"
          />
        );
      })}

      {showResult && (
        <circle cx={cx(2)} cy={yA} r="8"
          fill="none" stroke="#67e8f9" strokeWidth="2.5"/>
      )}

      {step >= 1 && step <= 6 && (
        <circle cx={cx(step)} cy={yA} r="4" fill="#4ade80"/>
      )}
      {step >= 8 && step <= 11 && (
        <circle cx={cx(6 - (step - 7))} cy={yA} r="4" fill="#f87171"/>
      )}

      <text x="320" y="122" textAnchor="middle" fontFamily="sans-serif"
        fontSize="11.5" fontWeight="bold" fill={statusColor}>
        {statusText}
      </text>
    </svg>
  );
};

/* ── Kalkulator Interaktif Pengurangan Garis Bilangan ─────────────── */
const InteraktifPengurangan = ({ lightMode = false }: { lightMode?: boolean }) => {
  const { language } = useLanguage();
  const visual = pickLang(visualTranslations, language);
  const [inputA, setInputA] = useState("");
  const [inputB, setInputB] = useState("");
  const [phase, setPhase] = useState<"idle" | "animating" | "done">("idle");
  const [animStep, setAnimStep] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const rawA = parseInt(inputA);
  const rawB = parseInt(inputB);
  const validA = inputA !== "" && !isNaN(rawA);
  const validB = inputB !== "" && !isNaN(rawB);
  const bothValid = validA && validB;

  const a = validA ? Math.max(-20, Math.min(20, rawA)) : 0;
  const b = validB ? Math.max(-20, Math.min(20, rawB)) : 0;
  const result = a - b;
  const steps = Math.abs(b);

  const ARC_DUR = 1.1;
  const totalMs = steps * ARC_DUR * 1000 + 900;

  const allPoints = bothValid ? [0, a, result] : validA ? [0, a] : [0];
  const minV = Math.min(...allPoints) - 2;
  const maxV = Math.max(...allPoints) + 2;
  const rangeW = Math.max(maxV - minV, 6);

  const SVG_W = 580;
  const SVG_H = 120;
  const PAD = 28;
  const lineY = 66;
  const toX = (n: number) => PAD + ((n - minV) / rangeW) * (SVG_W - PAD * 2);

  const visibleNums: number[] = [];
  for (let i = Math.ceil(minV); i <= Math.floor(maxV); i++) visibleNums.push(i);
  const labelStep = rangeW > 16 ? 5 : rangeW > 8 ? 2 : 1;

  useEffect(() => {
    if (phase !== "animating") return;
    timerRef.current = setTimeout(() => setPhase("done"), totalMs);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [phase, totalMs]);

  useEffect(() => {
    if (phase !== "animating") {
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
      return;
    }
    setAnimStep(0);
    stepIntervalRef.current = setInterval(() => {
      setAnimStep(s => s + 1);
    }, ARC_DUR * 1000);
    return () => { if (stepIntervalRef.current) clearInterval(stepIntervalRef.current); };
  }, [phase]);

  const handleOperate = () => {
    if (!bothValid) return;
    playPopSound();
    if (timerRef.current) clearTimeout(timerRef.current);
    if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    if (steps === 0) { setPhase("done"); return; }
    setAnimStep(0);
    setPhase("idle");
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase("animating")));
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    setAnimStep(0);
    setPhase("idle");
  };

  const arcUp    = b < 0;
  const arcColor = b < 0 ? "#4ade80" : "#f87171";
  const markerId = b < 0 ? "is-arrow-g" : "is-arrow-r";
  const unitPx   = (SVG_W - PAD * 2) / rangeW;

  const isDone = phase === "done";
  const resultEmoji = isDone ? (b === 0 ? "😐" : b > 0 ? "⬅️" : "➡️") : "";

  const lbl = {
    header: visual.calculator.header,
    num1: visual.calculator.num1,
    num2: visual.calculator.num2,
    result: visual.calculator.result,
    enterNums: visual.calculator.enterNumbers,
    enterNum2: visual.calculator.enterSecond(a),
    ready: visual.calculator.ready,
    stepping: visual.calculator.stepping(animStep, steps),
    done: `${a} − (${b}) = ${result} ${resultEmoji}`,
    hintPos: visual.calculator.hintPositive(steps),
    hintNeg: visual.calculator.hintNegative(steps),
    hintZero: visual.calculator.hintZero,
    btnAnimating: visual.calculator.animating,
    btnRepeat: visual.calculator.repeat,
    btnOperate: visual.calculator.operate,
    btnReset: visual.calculator.reset,
    startLabel: visual.calculator.start(a),
  };

  return (
    <div className={`rounded-2xl border overflow-hidden shadow-xl mb-4 ${lightMode ? "bg-white/80 border-orange-200" : "bg-slate-900/90 border-orange-500/40"}`}>
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 px-5 py-3 flex items-center gap-2">
        <span className="text-lg">🔢</span>
        <span className="font-display text-sm font-bold text-white tracking-wide">{lbl.header}</span>
      </div>

      <div className="px-4 py-4 space-y-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <div className="flex flex-col items-center gap-1">
            <span className={`text-xs font-body font-semibold ${lightMode ? "text-slate-500" : "text-orange-300/70"}`}>{lbl.num1}</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => { const v = inputA === "" ? 0 : parseInt(inputA); if (!isNaN(v)) { setInputA(String(Math.max(-20, v - 1))); handleReset(); } else { setInputA("-1"); handleReset(); } }}
                className={`w-8 h-12 rounded-l-xl border-2 border-r-0 text-lg font-bold transition-all active:scale-95 ${lightMode ? "bg-orange-100 border-orange-300 text-slate-600 hover:bg-orange-200" : "bg-slate-700 border-orange-500/60 text-orange-300 hover:bg-slate-600"}`}
              >−</button>
              <input
                type="number"
                value={inputA}
                onChange={e => { setInputA(e.target.value); handleReset(); }}
                placeholder="0"
                min={-20} max={20}
                className={`w-16 h-12 text-center text-xl font-bold border-y-2 outline-none transition-all font-mono [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none
                  ${lightMode ? "bg-orange-50 border-orange-300 text-slate-800" : "bg-slate-800 border-orange-500/60 text-orange-200"}
                  ${validA ? (lightMode ? "border-orange-500" : "border-orange-400") : ""}`}
              />
              <button
                onClick={() => { const v = inputA === "" ? 0 : parseInt(inputA); if (!isNaN(v)) { setInputA(String(Math.min(20, v + 1))); handleReset(); } else { setInputA("1"); handleReset(); } }}
                className={`w-8 h-12 rounded-r-xl border-2 border-l-0 text-lg font-bold transition-all active:scale-95 ${lightMode ? "bg-orange-100 border-orange-300 text-slate-600 hover:bg-orange-200" : "bg-slate-700 border-orange-500/60 text-orange-300 hover:bg-slate-600"}`}
              >+</button>
            </div>
          </div>

          <span className={`text-3xl font-bold mt-5 ${lightMode ? "text-slate-600" : "text-yellow-300"}`}>−</span>

          <div className="flex flex-col items-center gap-1">
            <span className={`text-xs font-body font-semibold ${lightMode ? "text-slate-500" : "text-orange-300/70"}`}>{lbl.num2}</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => { const v = inputB === "" ? 0 : parseInt(inputB); if (!isNaN(v)) { setInputB(String(Math.max(-20, v - 1))); handleReset(); } else { setInputB("-1"); handleReset(); } }}
                className={`w-8 h-12 rounded-l-xl border-2 border-r-0 text-lg font-bold transition-all active:scale-95 ${lightMode ? "bg-orange-100 border-orange-300 text-slate-600 hover:bg-orange-200" : "bg-slate-700 border-orange-500/60 text-orange-300 hover:bg-slate-600"}`}
              >−</button>
              <input
                type="number"
                value={inputB}
                onChange={e => { setInputB(e.target.value); handleReset(); }}
                placeholder="0"
                min={-20} max={20}
                className={`w-16 h-12 text-center text-xl font-bold border-y-2 outline-none transition-all font-mono [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none
                  ${lightMode ? "bg-orange-50 border-orange-300 text-slate-800" : "bg-slate-800 border-orange-500/60 text-orange-200"}
                  ${validB ? (b <= 0
                    ? (lightMode ? "border-red-400" : "border-red-400 shadow-[0_0_12px_rgba(248,113,113,0.3)]")
                    : (lightMode ? "border-green-500" : "border-green-400 shadow-[0_0_12px_rgba(74,222,128,0.3)]")
                  ) : ""}`}
              />
              <button
                onClick={() => { const v = inputB === "" ? 0 : parseInt(inputB); if (!isNaN(v)) { setInputB(String(Math.min(20, v + 1))); handleReset(); } else { setInputB("1"); handleReset(); } }}
                className={`w-8 h-12 rounded-r-xl border-2 border-l-0 text-lg font-bold transition-all active:scale-95 ${lightMode ? "bg-orange-100 border-orange-300 text-slate-600 hover:bg-orange-200" : "bg-slate-700 border-orange-500/60 text-orange-300 hover:bg-slate-600"}`}
              >+</button>
            </div>
          </div>

          <span className={`text-3xl font-bold mt-5 ${lightMode ? "text-slate-600" : "text-yellow-300"}`}>=</span>

          <div className="flex flex-col items-center gap-1">
            <span className={`text-xs font-body font-semibold ${lightMode ? "text-slate-500" : "text-orange-300/70"}`}>{lbl.result}</span>
            <div className={`w-20 h-12 flex items-center justify-center rounded-xl border-2 text-xl font-bold font-mono transition-all
              ${isDone
                ? (lightMode ? "bg-amber-50 border-amber-400 text-amber-700" : "bg-amber-900/30 border-amber-400 text-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.4)]")
                : (lightMode ? "bg-slate-100 border-slate-200 text-slate-300" : "bg-slate-800/50 border-slate-600 text-slate-500")
              }`}>
              {isDone ? result : "?"}
            </div>
          </div>
        </div>

        <div className={`rounded-xl p-3 border ${lightMode ? "bg-slate-50 border-slate-200" : "bg-slate-950/60 border-white/10"}`}>
          <p className={`text-xs text-center mb-2 font-body ${lightMode ? "text-slate-400" : "text-white/40"}`}>
            {phase === "idle" && !validA && lbl.enterNums}
            {phase === "idle" && validA && !validB && lbl.enterNum2}
            {phase === "idle" && bothValid && lbl.ready}
            {phase === "animating" && lbl.stepping}
            {phase === "done" && lbl.done}
          </p>

          <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} width="100%" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible" }}>
            <defs>
              <style>{`
                @keyframes isArcDraw {
                  0%   { stroke-dashoffset: 100; opacity: 0; }
                  15%  { opacity: 1; }
                  100% { stroke-dashoffset: 0; opacity: 1; }
                }
                @keyframes isShimmer {
                  0%, 100% { stroke-opacity: 0.65; }
                  50%      { stroke-opacity: 1; }
                }
                @keyframes isDotFade {
                  0%   { opacity: 0; transform: scale(0.4); }
                  100% { opacity: 1; transform: scale(1); }
                }
                @keyframes isRingPulse {
                  0%   { opacity: 0; transform: scale(0.5); }
                  60%  { opacity: 0.9; transform: scale(1.15); }
                  100% { opacity: 1; transform: scale(1); }
                }
                @keyframes isSparkle {
                  0%   { opacity: 1; transform: scale(1); }
                  100% { opacity: 0; transform: scale(3); }
                }
                .is-arc-draw   { animation: isArcDraw 1.0s cubic-bezier(0.4,0,0.2,1) both; }
                .is-arc-shimmer { animation: isShimmer 3s ease-in-out infinite; }
                .is-dot-fade   { animation: isDotFade 0.5s ease-out both; }
                .is-ring-pop   { animation: isRingPulse 0.8s cubic-bezier(0.34,1.4,0.64,1) forwards; transform-box: fill-box; transform-origin: center; }
                .is-sparkle    { animation: isSparkle 0.9s ease-out forwards; transform-box: fill-box; transform-origin: center; }
              `}</style>

              <filter id="is-glow-g" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur"/>
                <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.27  0 0 0 0 0.87  0 0 0 0 0.5  0 0 0 1 0" result="colored"/>
                <feMerge><feMergeNode in="colored"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="is-glow-r" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur"/>
                <feColorMatrix in="blur" type="matrix" values="0 0 0 0 1  0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 1 0" result="colored"/>
                <feMerge><feMergeNode in="colored"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="is-glow-amber" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur"/>
                <feColorMatrix in="blur" type="matrix" values="0 0 0 0 1  0 0 0 0 0.75  0 0 0 0 0  0 0 0 1 0" result="colored"/>
                <feMerge><feMergeNode in="colored"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="is-glow-dot" x="-80%" y="-80%" width="360%" height="360%">
                <feGaussianBlur stdDeviation="5" result="blur"/>
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>

              <linearGradient id="is-grad-g" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#bbf7d0"/>
                <stop offset="50%"  stopColor="#4ade80"/>
                <stop offset="100%" stopColor="#16a34a"/>
              </linearGradient>
              <linearGradient id="is-grad-r" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#fca5a5"/>
                <stop offset="50%"  stopColor="#f87171"/>
                <stop offset="100%" stopColor="#ef4444"/>
              </linearGradient>

              <marker id="is-axis-r" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
                <polygon points="0 0,9 3.5,0 7" fill="#FFD700"/>
              </marker>
              <marker id="is-axis-l" markerWidth="9" markerHeight="7" refX="1" refY="3.5" orient="auto-start-reverse">
                <polygon points="0 0,9 3.5,0 7" fill="#FFD700"/>
              </marker>
              <marker id="is-arrow-g" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0,8 3,0 6" fill="#4ade80"/>
              </marker>
              <marker id="is-arrow-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0,8 3,0 6" fill="#f87171"/>
              </marker>
            </defs>

            <line x1={10} y1={lineY} x2={SVG_W - 10} y2={lineY}
              stroke="#FFD700" strokeWidth="2.5"
              markerEnd="url(#is-axis-r)" markerStart="url(#is-axis-l)"
              style={{ filter: "drop-shadow(0 0 3px #FFD70088)" }}
            />

            {visibleNums.map(n => {
              const x = toX(n);
              const isZero = n === 0;
              const isA    = validA && n === a;
              const isRes  = isDone && n === result;
              const showLabel = n % labelStep === 0 || isA || isRes || isZero;
              const prominent = isZero || isA || isRes;
              const tickColor = isRes ? "#67e8f9" : isA ? "#fb923c" : isZero ? "#ffffff" : "#FFD700";
              const textColor = isRes ? "#67e8f9" : isA ? "#fb923c" : isZero ? "#ffffff" : (lightMode ? "#334155" : "#FFE57F");
              return (
                <g key={n}>
                  <line
                    x1={x} y1={prominent ? lineY - 11 : lineY - 6}
                    x2={x} y2={prominent ? lineY + 11 : lineY + 6}
                    stroke={tickColor} strokeWidth={prominent ? 2.5 : 1.5}
                    style={prominent ? { filter: `drop-shadow(0 0 4px ${tickColor}99)` } : undefined}
                  />
                  {showLabel && (
                    <text x={x} y={lineY + 26} textAnchor="middle" fontFamily="monospace"
                      fill={textColor}
                      fontSize={prominent ? 13 : 10}
                      fontWeight={prominent ? "bold" : "normal"}
                    >{n}</text>
                  )}
                </g>
              );
            })}

            {validA && phase === "idle" && (
              <g key={`is-dot-a-${a}`} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                <circle cx={toX(a)} cy={lineY} r="9" fill="#fb923c" opacity="0.18" className="is-dot-fade"/>
                <circle cx={toX(a)} cy={lineY} r="6" fill="#fb923c" filter="url(#is-glow-dot)" className="is-dot-fade"/>
              </g>
            )}

            {phase !== "idle" && Array.from({ length: steps }, (_, i) => {
              const x1 = b > 0 ? toX(a - i)     : toX(a + i);
              const x2 = b > 0 ? toX(a - i - 1) : toX(a + i + 1);
              const mx = (x1 + x2) / 2;
              const arcH = Math.min(34, unitPx * 0.6 + 10);
              const cy = arcUp ? lineY - arcH : lineY + arcH;
              const dPath = `M ${x1},${lineY} Q ${mx},${cy} ${x2},${lineY}`;
              const delay = `${i * ARC_DUR}s`;
              const glowFilter = arcUp ? "url(#is-glow-g)" : "url(#is-glow-r)";
              const gradId = arcUp ? "url(#is-grad-g)" : "url(#is-grad-r)";
              return (
                <g key={`is-arc-${i}`}>
                  <path d={dPath} fill="none" stroke={arcColor} strokeWidth="10"
                    strokeLinecap="round" strokeOpacity="0.18" pathLength="100"
                    strokeDasharray="100" className="is-arc-draw is-arc-shimmer"
                    style={{ animationDelay: delay }}
                  />
                  <path d={dPath} fill="none" stroke={gradId} strokeWidth="3.2"
                    strokeLinecap="round" pathLength="100" strokeDasharray="100"
                    filter={glowFilter} className="is-arc-draw"
                    style={{ animationDelay: delay }}
                    markerEnd={`url(#${markerId})`}
                  />
                </g>
              );
            })}

            {isDone && (
              <g>
                <circle cx={toX(result)} cy={lineY} r="13" fill="#fbbf24" opacity="0.15" className="is-dot-fade"/>
                <circle cx={toX(result)} cy={lineY} r="7" fill="#fbbf24" filter="url(#is-glow-amber)" className="is-dot-fade"/>
              </g>
            )}

            {isDone && (
              <g>
                <circle cx={toX(result)} cy={lineY} r="13"
                  fill="none" stroke="#fbbf24" strokeWidth="2.5"
                  filter="url(#is-glow-amber)" className="is-ring-pop"
                />
                {[0, 60, 120, 180, 240, 300].map((deg, si) => {
                  const rad = (deg * Math.PI) / 180;
                  const sx = toX(result) + Math.cos(rad) * 18;
                  const sy = lineY + Math.sin(rad) * 18;
                  return (
                    <circle key={`is-sp${si}`} cx={sx} cy={sy} r="2"
                      fill="#fbbf24" className="is-sparkle"
                      style={{ animationDelay: `${si * 0.06}s`, transformOrigin: `${sx}px ${sy}px` }}
                    />
                  );
                })}
              </g>
            )}

            {phase !== "idle" && (
              <text x={toX(a)} y={lineY - 22}
                textAnchor="middle" fontFamily="sans-serif" fontSize="9"
                fill="#fb923c" opacity="0.85">
                {lbl.startLabel}
              </text>
            )}
          </svg>
        </div>

        {bothValid && phase === "idle" && (
          <div className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-body ${lightMode ? "bg-orange-50 text-orange-700" : "bg-orange-900/30 text-orange-300"}`}>
            <span>{b > 0 ? "⬅️" : b < 0 ? "➡️" : "⏸️"}</span>
            <span>
              {b > 0 ? lbl.hintPos : b < 0 ? lbl.hintNeg : lbl.hintZero}
            </span>
          </div>
        )}
        {isDone && (
          <div className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-body font-semibold ${lightMode ? "bg-green-50 text-green-700 border border-green-200" : "bg-green-900/30 text-green-300 border border-green-500/30"}`}>
            <span>✅</span>
            <span>{a} − ({b}) = <strong>{result}</strong> {resultEmoji}</span>
          </div>
        )}

        <div className="flex justify-center">
          <button
            onClick={handleOperate}
            disabled={!bothValid || phase === "animating"}
            className={`px-6 py-2.5 rounded-xl font-display text-sm font-bold tracking-wide transition-all
              ${!bothValid || phase === "animating"
                ? "bg-slate-600/40 text-slate-400 cursor-not-allowed"
                : "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:shadow-orange-500/40 hover:scale-105 active:scale-95 cursor-pointer"
              }`}
          >
            {phase === "animating" ? lbl.btnAnimating : phase === "done" ? lbl.btnRepeat : lbl.btnOperate}
          </button>
          {phase === "done" && (
            <button
              onClick={() => { setInputA(""); setInputB(""); handleReset(); }}
              className={`ml-2 px-4 py-2.5 rounded-xl font-body text-sm transition-all cursor-pointer
                ${lightMode ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-slate-700/60 text-slate-300 hover:bg-slate-600/60"}`}
            >
              {lbl.btnReset}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ── Pola Percobaan Kurang: 2-2=0, 2-1=1, 2-0=2, 2-(-1)=3, 2-(-2)=4 ── */
const POLA_KURANG_ROWS = [
  { bLabel: "2",    bColor: "#38bdf8", res: 0,  resColor: "#94a3b8" },
  { bLabel: "1",    bColor: "#38bdf8", res: 1,  resColor: "#fbbf24" },
  { bLabel: "0",    bColor: "#94a3b8", res: 2,  resColor: "#fbbf24" },
  { bLabel: "(-1)", bColor: "#f87171", res: 3,  resColor: "#4ade80" },
  { bLabel: "(-2)", bColor: "#f87171", res: 4,  resColor: "#4ade80" },
];

const polaKurangTranslations = {
  id: {
    observation: "🔍 Perhatikan — apa yang terjadi saat bilangan yang dikurang berkurang 1?",
    subtrahendDecreases: "bilangan pengurang berkurang 1",
    resultIncreases: "hasil bertambah 1",
  },
  en: {
    observation: "🔍 Observe — what happens when the subtrahend decreases by 1?",
    subtrahendDecreases: "the subtrahend decreases by 1",
    resultIncreases: "the result increases by 1",
  },
  "ms-MY": {
    observation: "🔍 Perhatikan — apakah yang berlaku apabila nombor penolak berkurang 1?",
    subtrahendDecreases: "nombor penolak berkurang 1",
    resultIncreases: "hasil bertambah 1",
  },
  ja: {
    observation: "🔍 注目 — 引く数が1小さくなると、何が起こりますか？",
    subtrahendDecreases: "引く数が1小さくなる",
    resultIncreases: "答えが1大きくなる",
  },
  "zh-CN": {
    observation: "🔍 观察——当减数减少 1 时，会发生什么？",
    subtrahendDecreases: "减数减少 1",
    resultIncreases: "结果增加 1",
  },
  ru: {
    observation: "🔍 Наблюдение: что происходит, когда вычитаемое уменьшается на 1?",
    subtrahendDecreases: "вычитаемое уменьшается на 1",
    resultIncreases: "результат увеличивается на 1",
  },
} satisfies Record<Language, {
  observation: string;
  subtrahendDecreases: string;
  resultIncreases: string;
}>;

const PolaPercobaanKurang = ({ lightMode = false }: { lightMode?: boolean }) => {
  const { language } = useLanguage();
  const labels = pickLang(polaKurangTranslations, language);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const TOTAL = POLA_KURANG_ROWS.length - 1;
    const CYCLE = TOTAL + 3;
    let frame = 0;
    const iv = setInterval(() => {
      frame = (frame + 1) % CYCLE;
      setStep(frame <= TOTAL ? frame : TOTAL);
    }, 650);
    return () => clearInterval(iv);
  }, []);

  const ROW_H  = 58;
  const SVG_W  = 310;
  const SVG_H  = POLA_KURANG_ROWS.length * ROW_H + 30;
  const X2     = 44;
  const XMIN   = 78;
  const XB     = 132;
  const XEQ    = 190;
  const XRES   = 228;
  const ARC_L_CX = XB - 34;
  const ARC_R_CX = XRES + 34;

  return (
    <div className={`rounded-xl border p-4 mb-4 ${
      lightMode ? "bg-white/80 border-orange-200" : "bg-slate-900/70 border-orange-500/30"
    }`}>
      <p className={`text-xs font-body mb-2 text-center font-semibold ${
        lightMode ? "text-slate-800" : "text-orange-300/80"
      }`}>
        {labels.observation}
      </p>
      <div className="flex justify-center overflow-x-auto">
        <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} width="100%" style={{ maxWidth: SVG_W, display: "block" }}>
          <defs>
            <style>{`
              @keyframes arcAppearK {
                from { stroke-dashoffset: 100; opacity: 0; }
                to   { stroke-dashoffset: 0;   opacity: 1; }
              }
              @keyframes lblPopK {
                from { opacity: 0; transform: scale(0.4); }
                to   { opacity: 1; transform: scale(1); }
              }
              .arc-k  { stroke-dasharray: 100; animation: arcAppearK 0.55s cubic-bezier(0.22,1,0.36,1) both; }
              .lbl-k  { animation: lblPopK 0.35s cubic-bezier(0.34,1.56,0.64,1) 0.28s both; transform-box: fill-box; transform-origin: center; }
            `}</style>
            <marker id="karr-l" markerWidth="7" markerHeight="6" refX="6" refY="3" orient="auto">
              <polygon points="0 0,7 3,0 6" fill="#818cf8"/>
            </marker>
            <marker id="karr-r" markerWidth="7" markerHeight="6" refX="6" refY="3" orient="auto">
              <polygon points="0 0,7 3,0 6" fill="#fb923c"/>
            </marker>
          </defs>

          {/* rows */}
          {POLA_KURANG_ROWS.map(({ bLabel, bColor, res, resColor }, i) => {
            const y = 18 + i * ROW_H + ROW_H / 2;
            return (
              <g key={i}>
                <text x={X2}   y={y+7} textAnchor="middle" fontSize="22" fontWeight="bold" fill={lightMode ? "#334155" : "#c084fc"} fontFamily="monospace">2</text>
                <text x={XMIN} y={y+7} textAnchor="middle" fontSize="22" fontWeight="bold" fill={lightMode ? "#475569" : "#ffffff70"} fontFamily="monospace">−</text>
                <text x={XB}   y={y+7} textAnchor="middle" fontSize="20" fontWeight="bold" fill={bColor}
                  fontFamily="monospace" style={{ filter: `drop-shadow(0 0 5px ${bColor}99)` }}>{bLabel}</text>
                <text x={XEQ}  y={y+7} textAnchor="middle" fontSize="22" fontWeight="bold" fill={lightMode ? "#475569" : "#ffffff70"} fontFamily="monospace">=</text>
                <text x={XRES} y={y+7} textAnchor="middle" fontSize="22" fontWeight="bold" fill={resColor}
                  fontFamily="monospace" style={{ filter: `drop-shadow(0 0 6px ${resColor}99)` }}>{res}</text>
              </g>
            );
          })}

          {/* arcs */}
          {Array.from({ length: POLA_KURANG_ROWS.length - 1 }, (_, i) => {
            if (i >= step) return null;
            const y1  = 18 + i * ROW_H + ROW_H / 2 + 15;
            const y2  = 18 + (i + 1) * ROW_H + ROW_H / 2 - 15;
            const mid = (y1 + y2) / 2;
            return (
              <g key={`k${i}`}>
                {/* left arc — subtrahend decreases */}
                <path d={`M ${XB} ${y1} Q ${ARC_L_CX} ${mid} ${XB} ${y2}`}
                  fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round"
                  pathLength="100" className="arc-k"
                  markerEnd="url(#karr-l)"
                  style={{ filter: "drop-shadow(0 0 5px #818cf8aa)" }}
                />
                <text x={ARC_L_CX - 10} y={mid+5} textAnchor="middle" fontSize="11"
                  fontWeight="bold" fill={lightMode ? "#4338ca" : "#a5b4fc"} fontFamily="monospace" className="lbl-k">−1</text>

                {/* right arc — result increases */}
                <path d={`M ${XRES} ${y1} Q ${ARC_R_CX} ${mid} ${XRES} ${y2}`}
                  fill="none" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round"
                  pathLength="100" className="arc-k"
                  markerEnd="url(#karr-r)"
                  style={{ filter: "drop-shadow(0 0 5px #fb923caa)" }}
                />
                <text x={ARC_R_CX + 10} y={mid+5} textAnchor="middle" fontSize="11"
                  fontWeight="bold" fill={lightMode ? "#c2410c" : "#fed7aa"} fontFamily="monospace" className="lbl-k">+1</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex justify-center gap-6 mt-1 text-xs font-body">
        <span className={`flex items-center gap-1 ${lightMode ? "text-indigo-700" : "text-indigo-300"}`}>
          <svg width="18" height="8"><path d="M 0 4 Q 9 0 18 4" fill="none" stroke="#818cf8" strokeWidth="2"/></svg>
          {labels.subtrahendDecreases}
        </span>
        <span className={`flex items-center gap-1 ${lightMode ? "text-orange-700" : "text-orange-300"}`}>
          <svg width="18" height="8"><path d="M 0 4 Q 9 0 18 4" fill="none" stroke="#fb923c" strokeWidth="2"/></svg>
          {labels.resultIncreases}
        </span>
      </div>
    </div>
  );
};

const PenguranganBilanganBulatPage = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { language } = useLanguage();
  const lightMode = ["light", "forest", "pastel"].includes(theme);
  const [expandedSections, setExpandedSections] = useState<string[]>(["intro", "konsep", "contoh", "sifat", "kesimpulan"]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const translations = {
    id: {
      title: "PENGURANGAN BILANGAN BULAT",
      subtitle: "Kelas 7 - Bilangan Bulat - Materi Matematika",
      secIntroTitle: "Kunci Rahasia Pengurangan Bilangan Bulat",
      secKonsepTitle: "Ringkasan Intisari: Konsep Pengurangan",
      secContohTitle: "Contoh Soal dan Pembahasan",
      secSifatTitle: "Sifat-sifat Pengurangan Bilangan Bulat",
      secKesimpulanTitle: "Kesimpulan dan Tips",
      introP1: "Pernah bingung saat menghitung ",
      introP2: "? Tenang, kamu tidak sendirian! Pengurangan bilangan bulat memang terlihat rumit, tapi sebenarnya ada ",
      introBold: "satu trik sederhana",
      introP3: " yang akan membuatmu jago menyelesaikan soal apa pun.",
      goldenTrickTitle: "🔑 Trik Emas Pengurangan:",
      goldenTrickBody: "Mengurangi suatu bilangan sama dengan menambah dengan lawan bilangan tersebut!",
      goldenTrickNote: "Artinya, cukup ubah tanda pengurangan menjadi penjumlahan, lalu balik tanda bilangan pengurangnya!",
      illustrationBold: "Ilustrasi nyata: ",
      illustrationP: "Bayangkan kamu punya uang Rp100.000 dan harus membayar hutang Rp30.000. Ini bisa ditulis ",
      illustrationP2: ". Bisa juga dipikirkan sebagai: uangmu \"bertambah\" dengan nilai negatif (hutang), yaitu ",
      illustrationMath1: "100.000 - 30.000",
      illustrationMath2: "100.000 + (-30.000) = 70.000",
      rememberBold: "Ingat:",
      rememberP: "Di garis bilangan, ",
      rememberPBold: "pengurangan = bergerak ke KIRI",
      rememberP2: " sejumlah bilangan pengurang. Ini adalah kebalikan dari penjumlahan positif.",
      konsepP: "Cara paling mudah memahami pengurangan bilangan bulat adalah dengan",
      konsepBold: "garis bilangan",
      konsepP2: ". Di garis bilangan, pengurangan artinya bergerak ke",
      konsepBoldRed: "KIRI",
      konsepP3: ".",
      ruleTitle: "Aturan Jalan Pengurangan di Garis Bilangan:",
      ruleA: "a − b",
      ruleADesc: ": dari posisi a, mundur b langkah ke",
      ruleAKey: "kiri",
      ruleB: "a − (−b)",
      ruleBDesc: ": mengurangi negatif = maju b langkah ke",
      ruleBKey: "kanan",
      numberLineLabel: "Garis Bilangan",
      patternTitle: "Pola Pengurangan Bilangan Bulat:",
      patPosPosLabel: "Positif dikurangi Positif:",
      patPosNegLabel: "Positif dikurangi Negatif (hasilnya pasti lebih besar!):",
      patNegPosLabel: "Negatif dikurangi Positif:",
      patNegNegLabel: "Negatif dikurangi Negatif:",
      tipProBold: "Tips Pro:",
      tipProBody: "Setiap kali ketemu tanda \"minus-minus\"",
      tipProBody2: ", langsung ubah jadi \"plus\"",
      tipProBody3: ". Dua negatif yang bertemu akan saling menghilangkan!",
      badgeEasy: "MUDAH",
      badgeMedium: "SEDANG",
      badgeHard: "SULIT",
      badgeBonus: "BONUS",
      ex1Label: "Contoh 1",
      ex2Label: "Contoh 2",
      ex3Label: "Contoh 3: Soal Cerita",
      ex4Label: "Contoh 4: Rantai Pengurangan",
      solutionLabel: "PEMBAHASAN:",
      answerLabel: "Jawaban:",
      ex1Q: "Hitunglah hasil dari ",
      ex1QEnd: " menggunakan garis bilangan!",
      ex1S1: "Langkah 1:",
      ex1S1Body: " Mulai dari titik 0, bergerak 6 satuan ke ",
      ex1S1Bold: "kanan",
      ex1S1End: " (karena 6 positif).",
      ex1S2: "Langkah 2:",
      ex1S2Body: " Dari titik 6, mundur 4 satuan ke ",
      ex1S2Bold: "kiri",
      ex1S2End: " (pengurangan = mundur).",
      ex1S3: "Langkah 3: ",
      ex1S3Body: "Titik akhir berada di angka ",
      ex1S3End: ".",
      ex1VizLabel: "Visualisasi di Garis Bilangan",
      ex1LegRight: "+6 ke kanan",
      ex1LegLeft: "−4 ke kiri",
      ex1LegResult: "hasil = 2",
      ex1Conclusion: "Jadi, ",
      ex2Q: "Hitunglah hasil pengurangan berikut:",
      ex2aS1: "Langkah 1:",
      ex2aS1Body: " Ubah pengurangan menjadi penjumlahan dengan lawan bilangan.",
      ex2aS2: "Langkah 2:",
      ex2aS2Body: " Kedua bilangan negatif, jumlahkan nilainya dan beri tanda negatif.",
      ex2bS1: "Langkah 1:",
      ex2bS1Body: " Tanda minus-minus berubah jadi plus!",
      ex2bS2: "Langkah 2:",
      ex2bS2Body: " Jumlahkan kedua bilangan positif.",
      ex3QP1: "Seekor lumba-lumba melompat hingga mencapai ketinggian ",
      ex3QP2: " meter di atas permukaan air laut, kemudian menyelam hingga kedalaman ",
      ex3QP3: " meter di bawah permukaan. Berapa jarak total antara titik tertinggi lompatan dengan titik terendah penyelaman?",
      ex3ImgAlt: "Ilustrasi lumba-lumba melompat dan menyelam",
      ex3ImgCaption: "Sumber: Ilustrasi garis bilangan",
      ex3S1: "Langkah 1:",
      ex3S1Body: " Tentukan titik acuan dan nilai masing-masing posisi.",
      ex3Ref0: "Permukaan air laut = titik nol (0)",
      ex3RefUp: "Ketinggian lompatan = ",
      ex3RefUpEnd: " meter (di atas nol)",
      ex3RefDown: "Kedalaman penyelaman = ",
      ex3RefDownEnd: " meter (di bawah nol)",
      ex3S2: "Langkah 2:",
      ex3S2Body: " Hitung jarak = posisi atas dikurangi posisi bawah.",
      ex3S3: "Langkah 3:",
      ex3S3Body: " Terapkan rumus pengurangan.",
      ex3DistanceLabel: "Jarak",
      usually: "umumnya",
      and: "dan",
      ex3Conclusion: "Jadi, jarak antara puncak lompatan dengan kedalaman penyelaman adalah ",
      ex3ConcEnd: " meter.",
      ex4Q: "Hitunglah hasil dari ",
      ex4S1: "Langkah 1:",
      ex4S1Body: " Ubah semua pengurangan menjadi penjumlahan dengan lawan bilangan.",
      ex4S2: "Langkah 2:",
      ex4S2Body: " Hitung dari kiri ke kanan. Pertama, jumlahkan dua bilangan negatif:",
      ex4S3: "Langkah 3:",
      ex4S3Body: " Kemudian tambahkan dengan 21:",
      sifatP: "Pengurangan bilangan bulat memiliki sifat-sifat penting yang berbeda dari penjumlahan. Mari kita pelajari satu per satu:",
      sifat1Badge: "Sifat 1",
      sifat1Title: "Sifat Tertutup",
      sifat1Body: "Hasil pengurangan dua bilangan bulat ",
      sifat1Bold: "selalu bilangan bulat juga",
      sifat1Body2: ". Operasi ini tidak pernah menghasilkan bilangan di luar himpunan bilangan bulat.",
      sifat1KatexNote: "(Untuk setiap a dan b bilangan bulat, hasil a − b juga bilangan bulat)",
      sifat1PosPos: "positif − positif",
      sifat1NegPos: "negatif − positif",
      sifat1NegNeg: "negatif − negatif",
      sifat2Badge: "Sifat 2",
      sifat2Title: "Tidak Memiliki Sifat Komutatif",
      sifat2Body: "Berbeda dengan penjumlahan, ",
      sifat2Bold: "menukar urutan bilangan yang dikurangi MENGUBAH hasilnya",
      sifat2Body2: ".",
      sifat2OrderA: "Urutan asal:",
      sifat2OrderB: "Urutan dibalik:",
      sifat2Note: "Urutan sangat penting dalam pengurangan!",
      sifat3Badge: "Sifat 3",
      sifat3Title: "Tidak Memiliki Sifat Asosiatif",
      sifat3Body: "Cara ",
      sifat3Bold: "mengelompokkan ",
      sifat3Body2: "bilangan yang dikurangi mempengaruhi hasil akhirnya.",
      sifat3ProofLabel: "Contoh pembuktian:",
      sifat3NotEqual: "TIDAK sama dengan",
      sifat3Note: "Selalu kerjakan pengurangan dari kiri ke kanan!",
      sifat4Badge: "Sifat 4",
      sifat4Title: "Elemen Nol pada Pengurangan",
      sifat4Body: "Mengurangi suatu bilangan dengan nol menghasilkan bilangan itu sendiri. Namun, nol dikurangi bilangan menghasilkan lawan bilangan tersebut.",
      sifat4LabelA: "Dikurangi 0:",
      sifat4LabelB: "0 dikurangi:",
      cara1Title: "Cara 1 — Menggunakan Garis Bilangan",
      cara1Body: "Bayangkan kamu berdiri di titik awal pada garis bilangan. Arah gerakanmu menentukan hasilnya:",
      cara1SubNeg: "Dikurangi Negatif",
      cara1SubNegMath: " = maju ke ",
      cara1SubNegKey: "kanan",
      cara1SubNegEx: "Contoh: 4 − (−3) → maju 3 ke kanan",
      cara1SubPos: "Dikurangi Positif",
      cara1SubPosMath: " = mundur ke ",
      cara1SubPosKey: "kiri",
      cara1SubPosEx: "Contoh: 6 − 4 → mundur 4 ke kiri",
      cara1StepsLabel: "Langkah-langkah:",
      cara1Step1: "① Mulai dari titik pertama",
      cara1Step2: "② Mundur sesuai bilangan pengurang",
      cara1Step3: "③ Posisi akhir = hasil",
      cara2Title: "Cara 2 — Ubah ke Penjumlahan",
      cara2PosPos: "Positif − Positif",
      cara2PosNeg: "Positif − Negatif",
      cara2NegPos: "Negatif − Positif",
      cara2NegNeg: "Negatif − Negatif",
      cara2ExPosPos: "Contoh: 8 − 3 = 8 + (−3) = 5",
      cara2ExPosNeg: "Contoh: 4 − (−6) = 4 + 6 = 10",
      cara2ExNegPos: "Contoh: −5 − 3 = −(5+3) = −8",
      cara2ExNegNeg: "Contoh: −7 − (−2) = −7+2 = −5",
      sumPropTitle: "📋 Rangkuman Sifat Pengurangan",
      sumClosed: "Tertutup: ",
      sumClosedDesc: "Hasil selalu bilangan bulat",
      sumNotComm: "Tidak Komutatif: ",
      sumNotAssoc: "Tidak Asosiatif: ",
      sumZero: "Elemen Nol: ",
      tipsTitle: "Tips Mengubah Pengurangan ke Penjumlahan",
      tipsBody: "Dengan mengubah operasi pengurangan menjadi penjumlahan, perhitungan menjadi lebih mudah dan konsisten. Ingat satu aturan ini:",
      tipsQuote: "\"Ubah tanda operasi, balik tanda bilangan pengurang!\"",
      summaryTitle: "➖ RANGKUMAN LENGKAP",
      summarySubtitle: "Pengurangan Bilangan Bulat — Kelas 7",
      sum1Title: "Aturan Pengurangan Bilangan Bulat",
      sum1Rules: [
        { label: "Kunci Utama: a − b = a + (−b)", desc: "Setiap pengurangan dapat diubah menjadi penjumlahan dengan lawan dari bilangan pengurang.", color: "from-orange-900/70 to-orange-800/30 border-orange-500/50 text-orange-200" },
        { label: "(+) − (+): kurangi positif", desc: "Jika positif lebih besar → hasil positif. Jika negatif lebih besar → hasil negatif. Contoh: 5 − 8 = 5 + (−8) = −3", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
        { label: "(−) − (−): kurangi negatif", desc: "Mengurangi negatif = menambah positif. Contoh: (−5) − (−3) = (−5) + 3 = −2", color: "from-green-900/70 to-green-800/30 border-green-500/50 text-green-200" },
        { label: "Pengurangan TIDAK Komutatif", desc: "a − b ≠ b − a (umumnya). Urutan sangat penting! Contoh: 7 − 3 = 4, tetapi 3 − 7 = −4", color: "from-red-900/70 to-red-800/30 border-red-500/50 text-red-200" },
        { label: "Garis Bilangan: Pengurangan = Mundur", desc: "Mengurang bilangan positif = langkah ke kiri. Mengurang bilangan negatif = langkah ke kanan.", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      ],
      sum2Title: "Tips & Trik Jitu Pengurangan",
      sum2Tips: [
        { icon: "🔄", tip: "Selalu ubah pengurangan → penjumlahan", detail: "Ubah a − b menjadi a + (−b) terlebih dahulu, lalu gunakan aturan penjumlahan. Ini strategi paling aman!", color: "bg-orange-900/30 border-orange-500/30" },
        { icon: "⚠️", tip: "Hati-hati dengan dua tanda negatif", detail: "a − (−b) = a + b. Dua tanda minus berturut-turut menjadi plus! Contoh: 5 − (−3) = 5 + 3 = 8.", color: "bg-red-900/30 border-red-500/30" },
        { icon: "🎯", tip: "Cek tanda hasil dengan nilai mutlak", detail: "Hitung nilai mutlak kedua bilangan, kurangi yang lebih kecil dari yang lebih besar, lalu ambil tanda dari bilangan yang nilai mutlaknya lebih besar.", color: "bg-yellow-900/30 border-yellow-500/30" },
        { icon: "✅", tip: "Verifikasi dengan penjumlahan balik", detail: "Jika a − b = c, maka c + b harus = a. Gunakan ini untuk memeriksa jawabanmu!", color: "bg-green-900/30 border-green-500/30" },
      ],
      conclusionFinal: "KESIMPULAN",
      conclusionBody: "Pengurangan bilangan bulat sebenarnya ",
      conclusionBold: "adalah penjumlahan yang tersamarkan",
      conclusionBody2: "! Cukup ingat satu rumus ajaib: ",
      conclusionFormula: "a − b = a + (−b)",
      conclusionBody3: ". Ubah semua pengurangan menjadi penjumlahan, dan kamu tidak perlu menghafal aturan baru sama sekali!",
      tags: ["a − b = a + (−b)", "Dua Minus = Plus", "Tidak Komutatif", "Garis Bilangan", "Nilai Mutlak"],
      nextLabel: "🚀 Siap lanjut ke Perkalian Bilangan Bulat!",
      backBtn: "Kembali ke Daftar Materi",
    },
    en: {
      title: "SUBTRACTION OF INTEGERS",
      subtitle: "Grade 7 - Integers - Mathematics",
      secIntroTitle: "The Secret Key to Integer Subtraction",
      secKonsepTitle: "Core Concept Summary: Subtraction",
      secContohTitle: "Worked Examples",
      secSifatTitle: "Properties of Integer Subtraction",
      secKesimpulanTitle: "Conclusion & Tips",
      introP1: "Ever confused when calculating ",
      introP2: "? Don't worry, you're not alone! Integer subtraction may look tricky, but there's actually ",
      introBold: "one simple trick",
      introP3: " that will make you great at solving any problem.",
      goldenTrickTitle: "🔑 The Golden Subtraction Trick:",
      goldenTrickBody: "Subtracting a number is the same as adding its opposite!",
      goldenTrickNote: "Simply change the subtraction sign to addition, then flip the sign of the number being subtracted!",
      illustrationBold: "Real-world example: ",
      illustrationP: "Imagine you have $100 and need to pay a debt of $30. This can be written as ",
      illustrationP2: ". It can also be thought of as: your money \"increases\" by a negative amount (debt), i.e. ",
      illustrationMath1: "100 - 30",
      illustrationMath2: "100 + (-30) = 70",
      rememberBold: "Remember:",
      rememberP: "On the number line, ",
      rememberPBold: "subtraction = moving LEFT",
      rememberP2: " by the amount of the subtrahend. This is the opposite of adding a positive number.",
      konsepP: "The easiest way to understand integer subtraction is with a",
      konsepBold: "number line",
      konsepP2: ". On the number line, subtraction means moving to the",
      konsepBoldRed: "LEFT",
      konsepP3: ".",
      ruleTitle: "Movement Rules for Subtraction on the Number Line:",
      ruleA: "a − b",
      ruleADesc: ": from position a, move b steps to the",
      ruleAKey: "left",
      ruleB: "a − (−b)",
      ruleBDesc: ": subtracting a negative = move b steps to the",
      ruleBKey: "right",
      numberLineLabel: "Number Line",
      patternTitle: "Integer Subtraction Patterns:",
      patPosPosLabel: "Positive minus Positive:",
      patPosNegLabel: "Positive minus Negative (result is always larger!):",
      patNegPosLabel: "Negative minus Positive:",
      patNegNegLabel: "Negative minus Negative:",
      tipProBold: "Pro Tip:",
      tipProBody: "Whenever you see a \"minus-minus\"",
      tipProBody2: ", immediately change it to \"plus\"",
      tipProBody3: ". Two negatives meeting each other cancel out!",
      badgeEasy: "Easy",
      badgeMedium: "Medium",
      badgeHard: "Hard",
      badgeBonus: "BONUS",
      ex1Label: "Example 1",
      ex2Label: "Example 2",
      ex3Label: "Example 3: Word Problem",
      ex4Label: "Example 4: Chain Subtraction",
      solutionLabel: "SOLUTION:",
      answerLabel: "Answer:",
      ex1Q: "Calculate the result of ",
      ex1QEnd: " using a number line!",
      ex1S1: "Step 1:",
      ex1S1Body: " Start at 0, move 6 units to the ",
      ex1S1Bold: "right",
      ex1S1End: " (since 6 is positive).",
      ex1S2: "Step 2:",
      ex1S2Body: " From 6, step back 4 units to the ",
      ex1S2Bold: "left",
      ex1S2End: " (subtraction = stepping back).",
      ex1S3: "Step 3: ",
      ex1S3Body: "The final position is at ",
      ex1S3End: ".",
      ex1VizLabel: "Number Line Visualization",
      ex1LegRight: "+6 to the right",
      ex1LegLeft: "−4 to the left",
      ex1LegResult: "result = 2",
      ex1Conclusion: "Therefore, ",
      ex2Q: "Calculate the following subtractions:",
      ex2aS1: "Step 1:",
      ex2aS1Body: " Convert subtraction to addition with the opposite number.",
      ex2aS2: "Step 2:",
      ex2aS2Body: " Both numbers are negative; add their absolute values and keep the negative sign.",
      ex2bS1: "Step 1:",
      ex2bS1Body: " Minus-minus becomes plus!",
      ex2bS2: "Step 2:",
      ex2bS2Body: " Add the two positive numbers.",
      ex3QP1: "A dolphin leaps to a height of ",
      ex3QP2: " metres above sea level, then dives to a depth of ",
      ex3QP3: " metres below the surface. What is the total distance between the highest point of the leap and the lowest point of the dive?",
      ex3ImgAlt: "Illustration of a dolphin leaping and diving",
      ex3ImgCaption: "Source: Number line illustration",
      ex3S1: "Step 1:",
      ex3S1Body: " Establish the reference point and the value of each position.",
      ex3Ref0: "Sea level = zero point (0)",
      ex3RefUp: "Height of leap = ",
      ex3RefUpEnd: " metres (above zero)",
      ex3RefDown: "Depth of dive = ",
      ex3RefDownEnd: " metres (below zero)",
      ex3S2: "Step 2:",
      ex3S2Body: " Calculate the distance = upper position minus lower position.",
      ex3S3: "Step 3:",
      ex3S3Body: " Apply the subtraction formula.",
      ex3DistanceLabel: "Distance",
      usually: "in general",
      and: "and",
      ex3Conclusion: "Therefore, the distance between the peak of the leap and the depth of the dive is ",
      ex3ConcEnd: " metres.",
      ex4Q: "Calculate ",
      ex4S1: "Step 1:",
      ex4S1Body: " Convert all subtractions to addition with the opposite number.",
      ex4S2: "Step 2:",
      ex4S2Body: " Work from left to right. First, add the two negative numbers:",
      ex4S3: "Step 3:",
      ex4S3Body: " Then add 21:",
      sifatP: "Integer subtraction has important properties that differ from addition. Let's study them one by one:",
      sifat1Badge: "Property 1",
      sifat1Title: "Closure Property",
      sifat1Body: "The result of subtracting two integers is ",
      sifat1Bold: "always an integer",
      sifat1Body2: ". This operation never produces a number outside the set of integers.",
      sifat1KatexNote: "(For every a and b integer, the result a − b is also an integer)",
      sifat1PosPos: "positive − positive",
      sifat1NegPos: "negative − positive",
      sifat1NegNeg: "negative − negative",
      sifat2Badge: "Property 2",
      sifat2Title: "No Commutative Property",
      sifat2Body: "Unlike addition, ",
      sifat2Bold: "swapping the order of numbers in subtraction CHANGES the result",
      sifat2Body2: ".",
      sifat2OrderA: "Original order:",
      sifat2OrderB: "Reversed order:",
      sifat2Note: "Order matters in subtraction!",
      sifat3Badge: "Property 3",
      sifat3Title: "No Associative Property",
      sifat3Body: "The way you ",
      sifat3Bold: "group ",
      sifat3Body2: "numbers in subtraction affects the final result.",
      sifat3ProofLabel: "Verification example:",
      sifat3NotEqual: "NOT equal to",
      sifat3Note: "Always perform subtraction from left to right!",
      sifat4Badge: "Property 4",
      sifat4Title: "Zero Element in Subtraction",
      sifat4Body: "Subtracting zero from a number gives that number itself. However, zero minus a number gives the opposite of that number.",
      sifat4LabelA: "Minus 0:",
      sifat4LabelB: "0 minus:",
      cara1Title: "Method 1 — Using the Number Line",
      cara1Body: "Imagine you are standing at the starting point on the number line. Your direction of movement determines the result:",
      cara1SubNeg: "Subtract Negative",
      cara1SubNegMath: " = move to the ",
      cara1SubNegKey: "right",
      cara1SubNegEx: "Example: 4 − (−3) → move 3 to the right",
      cara1SubPos: "Subtract Positive",
      cara1SubPosMath: " = step back to the ",
      cara1SubPosKey: "left",
      cara1SubPosEx: "Example: 6 − 4 → step back 4 to the left",
      cara1StepsLabel: "Steps:",
      cara1Step1: "① Start from the first number",
      cara1Step2: "② Step back by the subtrahend",
      cara1Step3: "③ Final position = result",
      cara2Title: "Method 2 — Convert to Addition",
      cara2PosPos: "Positive − Positive",
      cara2PosNeg: "Positive − Negative",
      cara2NegPos: "Negative − Positive",
      cara2NegNeg: "Negative − Negative",
      cara2ExPosPos: "Example: 8 − 3 = 8 + (−3) = 5",
      cara2ExPosNeg: "Example: 4 − (−6) = 4 + 6 = 10",
      cara2ExNegPos: "Example: −5 − 3 = −(5+3) = −8",
      cara2ExNegNeg: "Example: −7 − (−2) = −7+2 = −5",
      sumPropTitle: "📋 Subtraction Properties Summary",
      sumClosed: "Closure: ",
      sumClosedDesc: "Result is always an integer",
      sumNotComm: "Not Commutative: ",
      sumNotAssoc: "Not Associative: ",
      sumZero: "Zero Element: ",
      tipsTitle: "Tips for Converting Subtraction to Addition",
      tipsBody: "By converting subtraction to addition, calculations become easier and more consistent. Remember this one rule:",
      tipsQuote: "\"Change the operation sign, flip the sign of the number being subtracted!\"",
      summaryTitle: "➖ COMPLETE SUMMARY",
      summarySubtitle: "Integer Subtraction — Grade 7",
      sum1Title: "Rules of Integer Subtraction",
      sum1Rules: [
        { label: "Golden Rule: a − b = a + (−b)", desc: "Every subtraction can be converted to addition with the opposite of the subtrahend.", color: "from-orange-900/70 to-orange-800/30 border-orange-500/50 text-orange-200" },
        { label: "(+) − (+): subtract positive", desc: "If positive is larger → positive result. If negative is larger → negative result. Example: 5 − 8 = 5 + (−8) = −3", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
        { label: "(−) − (−): subtract negative", desc: "Subtracting a negative = adding a positive. Example: (−5) − (−3) = (−5) + 3 = −2", color: "from-green-900/70 to-green-800/30 border-green-500/50 text-green-200" },
        { label: "Subtraction is NOT Commutative", desc: "a − b ≠ b − a (generally). Order is crucial! Example: 7 − 3 = 4, but 3 − 7 = −4", color: "from-red-900/70 to-red-800/30 border-red-500/50 text-red-200" },
        { label: "Number Line: Subtraction = Step Back", desc: "Subtracting a positive = step left. Subtracting a negative = step right.", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      ],
      sum2Title: "Smart Tips & Tricks for Subtraction",
      sum2Tips: [
        { icon: "🔄", tip: "Always convert subtraction → addition", detail: "Change a − b to a + (−b) first, then use the addition rules. This is the safest strategy!", color: "bg-orange-900/30 border-orange-500/30" },
        { icon: "⚠️", tip: "Watch out for double negatives", detail: "a − (−b) = a + b. Two consecutive minus signs become plus! Example: 5 − (−3) = 5 + 3 = 8.", color: "bg-red-900/30 border-red-500/30" },
        { icon: "🎯", tip: "Check the sign using absolute values", detail: "Calculate the absolute values of both numbers, subtract the smaller from the larger, then take the sign of the number with the larger absolute value.", color: "bg-yellow-900/30 border-yellow-500/30" },
        { icon: "✅", tip: "Verify with reverse addition", detail: "If a − b = c, then c + b must equal a. Use this to check your answers!", color: "bg-green-900/30 border-green-500/30" },
      ],
      conclusionFinal: "CONCLUSION",
      conclusionBody: "Integer subtraction is actually ",
      conclusionBold: "addition in disguise",
      conclusionBody2: "! Just remember one magic formula: ",
      conclusionFormula: "a − b = a + (−b)",
      conclusionBody3: ". Convert all subtractions to addition and you won't need to memorise any new rules at all!",
      tags: ["a − b = a + (−b)", "Double Minus = Plus", "Not Commutative", "Number Line", "Absolute Value"],
      nextLabel: "🚀 Ready for Integer Multiplication!",
      backBtn: "Back to Material List",
    },
    ja: {
      title: "整数の引き算",
      subtitle: "中学1年 - 整数 - 数学",
      secIntroTitle: "整数の引き算の秘密のカギ",
      secKonsepTitle: "概念まとめ：引き算",
      secContohTitle: "例題と解説",
      secSifatTitle: "整数の引き算の性質",
      secKesimpulanTitle: "結論とヒント",
      introP1: "計算で困ったことはありませんか",
      introP2: "？大丈夫、あなただけではありません！整数の引き算は難しそうに見えますが、実は",
      introBold: "たった一つのコツ",
      introP3: "でどんな問題も解けるようになります。",
      goldenTrickTitle: "🔑 引き算の黄金ルール：",
      goldenTrickBody: "ある数を引くことは、その数の反数を足すことと同じです！",
      goldenTrickNote: "引き算の記号を足し算に変えて、引く数の符号を逆にするだけです！",
      illustrationBold: "身近な例：",
      illustrationP: "$100持っていて$30の借金を返す場合",
      illustrationP2: "。または「負の金額（借金）を足す」と考えると、",
      illustrationMath1: "100 - 30",
      illustrationMath2: "100 + (-30) = 70",
      rememberBold: "覚えよう：",
      rememberP: "数直線では、",
      rememberPBold: "引き算 = 左へ移動",
      rememberP2: "引く数の分だけ移動します。これは正の数を足すことと反対方向です。",
      konsepP: "整数の引き算を理解する一番簡単な方法は",
      konsepBold: "数直線",
      konsepP2: "を使うことです。数直線では、引き算は",
      konsepBoldRed: "左",
      konsepP3: "への移動を意味します。",
      ruleTitle: "数直線での引き算の移動ルール：",
      ruleA: "a − b",
      ruleADesc: "：位置 a から b ステップ",
      ruleAKey: "左",
      ruleB: "a − (−b)",
      ruleBDesc: "：負の数を引く ＝ b ステップ",
      ruleBKey: "右",
      numberLineLabel: "数直線",
      patternTitle: "整数の引き算のパターン：",
      patPosPosLabel: "正 − 正：",
      patPosNegLabel: "正 − 負（結果は必ず大きくなる！）：",
      patNegPosLabel: "負 − 正：",
      patNegNegLabel: "負 − 負：",
      tipProBold: "プロのヒント：",
      tipProBody: "「マイナスマイナス」",
      tipProBody2: "が出てきたら、すぐに「プラス」",
      tipProBody3: "に変えましょう。負が2つ重なると打ち消し合います！",
      badgeEasy: "基本",
      badgeMedium: "標準",
      badgeHard: "発展",
      badgeBonus: "ボーナス",
      ex1Label: "例題 1",
      ex2Label: "例題 2",
      ex3Label: "例題 3：文章題",
      ex4Label: "例題 4：連続引き算",
      solutionLabel: "解説：",
      answerLabel: "答え：",
      ex1Q: "数直線を使って",
      ex1QEnd: "の答えを求めよ！",
      ex1S1: "手順 1：",
      ex1S1Body: "0から出発して、6単位",
      ex1S1Bold: "右",
      ex1S1End: "に移動する（6は正の数なので）。",
      ex1S2: "手順 2：",
      ex1S2Body: "6から4単位",
      ex1S2Bold: "左",
      ex1S2End: "に戻る（引き算 = 戻る）。",
      ex1S3: "手順 3：",
      ex1S3Body: "最終位置は",
      ex1S3End: "。",
      ex1VizLabel: "数直線での視覚化",
      ex1LegRight: "+6 右へ",
      ex1LegLeft: "−4 左へ",
      ex1LegResult: "結果 = 2",
      ex1Conclusion: "よって、",
      ex2Q: "次の引き算を計算せよ：",
      ex2aS1: "手順 1：",
      ex2aS1Body: "引き算を反数の足し算に変換する。",
      ex2aS2: "手順 2：",
      ex2aS2Body: "両方とも負の数なので、絶対値を足して負の符号をつける。",
      ex2bS1: "手順 1：",
      ex2bS1Body: "マイナスマイナスはプラスになる！",
      ex2bS2: "手順 2：",
      ex2bS2Body: "2つの正の数を足す。",
      ex3QP1: "イルカが海面から",
      ex3QP2: "メートルの高さまでジャンプし、その後",
      ex3QP3: "メートルの深さまで潜りました。ジャンプの最高点と潜水の最深点の間の距離はいくらですか？",
      ex3ImgAlt: "イルカがジャンプして潜る図",
      ex3ImgCaption: "出典：数直線イラスト",
      ex3S1: "手順 1：",
      ex3S1Body: "基準点と各位置の値を決める。",
      ex3Ref0: "海面 = 原点 (0)",
      ex3RefUp: "ジャンプの高さ =",
      ex3RefUpEnd: "メートル（ゼロより上）",
      ex3RefDown: "潜水の深さ =",
      ex3RefDownEnd: "メートル（ゼロより下）",
      ex3S2: "手順 2：",
      ex3S2Body: "距離 = 上の位置 − 下の位置 で計算する。",
      ex3S3: "手順 3：",
      ex3S3Body: "引き算の公式を適用する。",
      ex3DistanceLabel: "距離",
      usually: "一般に",
      and: "と",
      ex3Conclusion: "よって、ジャンプの最高点と潜水の最深点の間の距離は",
      ex3ConcEnd: "メートルです。",
      ex4Q: "次を計算せよ：",
      ex4S1: "手順 1：",
      ex4S1Body: "すべての引き算を反数の足し算に変換する。",
      ex4S2: "手順 2：",
      ex4S2Body: "左から右へ計算する。まず、2つの負の数を足す：",
      ex4S3: "手順 3：",
      ex4S3Body: "次に 21 を足す：",
      sifatP: "整数の引き算には、足し算と異なる重要な性質があります。一つずつ学びましょう：",
      sifat1Badge: "性質 1",
      sifat1Title: "閉包性",
      sifat1Body: "2つの整数の引き算の結果は",
      sifat1Bold: "常に整数",
      sifat1Body2: "です。この演算は整数の集合の外の数を生み出しません。",
      sifat1KatexNote: "（a と b がすべて整数のとき、a − b も整数）",
      sifat1PosPos: "正 − 正",
      sifat1NegPos: "負 − 正",
      sifat1NegNeg: "負 − 負",
      sifat2Badge: "性質 2",
      sifat2Title: "交換法則が成り立たない",
      sifat2Body: "足し算とは異なり、",
      sifat2Bold: "引き算で数の順序を入れ替えると結果が変わります",
      sifat2Body2: "。",
      sifat2OrderA: "元の順序：",
      sifat2OrderB: "順序を逆にすると：",
      sifat2Note: "引き算では順序がとても重要です！",
      sifat3Badge: "性質 3",
      sifat3Title: "結合法則が成り立たない",
      sifat3Body: "引き算の数を",
      sifat3Bold: "グループ化する方法",
      sifat3Body2: "によって最終結果が変わります。",
      sifat3ProofLabel: "確認の例：",
      sifat3NotEqual: "とは等しくない",
      sifat3Note: "引き算は必ず左から右に計算しましょう！",
      sifat4Badge: "性質 4",
      sifat4Title: "引き算のゼロ元素",
      sifat4Body: "ある数から0を引くとその数自身になります。しかし、0からある数を引くとその数の反数になります。",
      sifat4LabelA: "0 を引く：",
      sifat4LabelB: "0 から引く：",
      cara1Title: "方法 1 — 数直線を使う",
      cara1Body: "数直線の出発点に立っていると想像してください。移動する方向が結果を決めます：",
      cara1SubNeg: "負の数を引く",
      cara1SubNegMath: "=",
      cara1SubNegKey: "右",
      cara1SubNegEx: "例：4 − (−3) → 右に3移動",
      cara1SubPos: "正の数を引く",
      cara1SubPosMath: "=",
      cara1SubPosKey: "左",
      cara1SubPosEx: "例：6 − 4 → 左に4戻る",
      cara1StepsLabel: "手順：",
      cara1Step1: "① 最初の数から出発",
      cara1Step2: "② 引く数の分だけ戻る",
      cara1Step3: "③ 最終位置 = 答え",
      cara2Title: "方法 2 — 足し算に変換する",
      cara2PosPos: "正 − 正",
      cara2PosNeg: "正 − 負",
      cara2NegPos: "負 − 正",
      cara2NegNeg: "負 − 負",
      cara2ExPosPos: "例：8 − 3 = 8 + (−3) = 5",
      cara2ExPosNeg: "例：4 − (−6) = 4 + 6 = 10",
      cara2ExNegPos: "例：−5 − 3 = −(5+3) = −8",
      cara2ExNegNeg: "例：−7 − (−2) = −7+2 = −5",
      sumPropTitle: "📋 引き算の性質まとめ",
      sumClosed: "閉包性：",
      sumClosedDesc: "結果は常に整数",
      sumNotComm: "非交換法則：",
      sumNotAssoc: "非結合法則：",
      sumZero: "ゼロ元素：",
      tipsTitle: "引き算を足し算に変換するヒント",
      tipsBody: "引き算を足し算に変換することで、計算がより簡単で一貫性のあるものになります。この一つのルールを覚えましょう：",
      tipsQuote: "「演算の符号を変えて、引く数の符号を逆にする！」",
      summaryTitle: "➖ 完全まとめ",
      summarySubtitle: "整数の引き算 — 中学1年",
      sum1Title: "整数の引き算のルール",
      sum1Rules: [
        { label: "黄金ルール：a − b = a + (−b)", desc: "すべての引き算は、引く数の反数を足す形に変換できます。", color: "from-orange-900/70 to-orange-800/30 border-orange-500/50 text-orange-200" },
        { label: "(+) − (+)：正の数を引く", desc: "正が大きい → 正の結果。負が大きい → 負の結果。例：5 − 8 = 5 + (−8) = −3", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
        { label: "(−) − (−)：負の数を引く", desc: "負を引く ＝ 正を足す。例：(−5) − (−3) = (−5) + 3 = −2", color: "from-green-900/70 to-green-800/30 border-green-500/50 text-green-200" },
        { label: "引き算に交換法則はない", desc: "a − b ≠ b − a（一般的に）。順序がとても重要！例：7 − 3 = 4、しかし 3 − 7 = −4", color: "from-red-900/70 to-red-800/30 border-red-500/50 text-red-200" },
        { label: "数直線：引き算 = 戻る", desc: "正の数を引く = 左に移動。負の数を引く = 右に移動。", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      ],
      sum2Title: "引き算のスマートなヒントとコツ",
      sum2Tips: [
        { icon: "🔄", tip: "常に引き算 → 足し算に変換する", detail: "まず a − b を a + (−b) に変換し、足し算のルールを使います。これが最も確実な方法です！", color: "bg-orange-900/30 border-orange-500/30" },
        { icon: "⚠️", tip: "二重マイナスに注意", detail: "a − (−b) = a + b。マイナスが2つ連続するとプラスになります！例：5 − (−3) = 5 + 3 = 8。", color: "bg-red-900/30 border-red-500/30" },
        { icon: "🎯", tip: "絶対値で符号を確認する", detail: "両方の絶対値を計算し、小さい方を大きい方から引いて、絶対値が大きい方の符号をつけます。", color: "bg-yellow-900/30 border-yellow-500/30" },
        { icon: "✅", tip: "逆の足し算で確認する", detail: "a − b = c ならば、c + b = a のはず。これを使って答えを確認しましょう！", color: "bg-green-900/30 border-green-500/30" },
      ],
      conclusionFinal: "結論",
      conclusionBody: "整数の引き算は実は",
      conclusionBold: "足し算に変換できる演算",
      conclusionBody2: "です！魔法の公式を一つ覚えるだけでいいのです：",
      conclusionFormula: "a − b = a + (−b)",
      conclusionBody3: "。すべての引き算を足し算に変換すれば、新しいルールを一切覚える必要がありません！",
      tags: ["a − b = a + (−b)", "マイナスマイナス = プラス", "非交換法則", "数直線", "絶対値"],
      nextLabel: "🚀 整数の掛け算へ進もう！",
      backBtn: "教材リストに戻る",
    },
  };

  const conceptTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      title: "PENOLAKAN NOMBOR BULAT",
      subtitle: "Tingkatan 1 - Nombor Bulat - Matematik",
      secKonsepTitle: "Ringkasan Konsep Penolakan",
      konsepP: "Cara paling mudah untuk memahami penolakan nombor bulat ialah menggunakan",
      konsepBold: "garis nombor",
      konsepP2: ". Pada garis nombor, penolakan bermaksud bergerak ke",
      konsepBoldRed: "KIRI",
      konsepP3: ".",
      ruleTitle: "Peraturan Pergerakan Penolakan pada Garis Nombor:",
      ruleA: "a − b",
      ruleADesc: ": dari kedudukan a, undur b langkah ke",
      ruleAKey: "kiri",
      ruleB: "a − (−b)",
      ruleBDesc: ": menolak nombor negatif = maju b langkah ke",
      ruleBKey: "kanan",
      numberLineLabel: "Garis Nombor",
      patternTitle: "Pola Penolakan Nombor Bulat:",
      patPosPosLabel: "Positif ditolak Positif:",
      patPosNegLabel: "Positif ditolak Negatif (hasilnya pasti lebih besar!):",
      patNegPosLabel: "Negatif ditolak Positif:",
      patNegNegLabel: "Negatif ditolak Negatif:",
      tipProBold: "Petua Pro:",
      tipProBody: "Setiap kali menemui tanda \"tolak-tolak\"",
      tipProBody2: ", terus tukarkannya kepada \"tambah\"",
      tipProBody3: ". Dua tanda negatif yang bertemu akan saling menghapuskan!",
    },
    ja: translations.ja,
    "zh-CN": {
      title: "整数减法",
      subtitle: "七年级 - 整数 - 数学",
      secKonsepTitle: "整数减法核心概念",
      konsepP: "理解整数减法最简单的方法是借助",
      konsepBold: "数轴",
      konsepP2: "。在数轴上，减法表示向",
      konsepBoldRed: "左",
      konsepP3: "移动。",
      ruleTitle: "数轴上的减法移动规则：",
      ruleA: "a − b",
      ruleADesc: "：从位置 a 向后移动 b 步到",
      ruleAKey: "左边",
      ruleB: "a − (−b)",
      ruleBDesc: "：减去负数 = 向前移动 b 步到",
      ruleBKey: "右边",
      numberLineLabel: "数轴",
      patternTitle: "整数减法的规律：",
      patPosPosLabel: "正数减正数：",
      patPosNegLabel: "正数减负数（结果一定更大！）：",
      patNegPosLabel: "负数减正数：",
      patNegNegLabel: "负数减负数：",
      tipProBold: "小窍门：",
      tipProBody: "遇到连续的两个减号时",
      tipProBody2: "，直接把它改成加号",
      tipProBody3: "。两个负号相遇会抵消！",
    },
    ru: {
      title: "ВЫЧИТАНИЕ ЦЕЛЫХ ЧИСЕЛ",
      subtitle: "7 класс — Целые числа — Математика",
      secKonsepTitle: "Кратко о вычитании целых чисел",
      konsepP: "Самый простой способ понять вычитание целых чисел — использовать",
      konsepBold: "числовую прямую",
      konsepP2: ". На числовой прямой вычитание означает движение",
      konsepBoldRed: "ВЛЕВО",
      konsepP3: ".",
      ruleTitle: "Правила движения при вычитании на числовой прямой:",
      ruleA: "a − b",
      ruleADesc: ": от точки a переместитесь на b шагов назад,",
      ruleAKey: "влево",
      ruleB: "a − (−b)",
      ruleBDesc: ": вычитание отрицательного числа = на b шагов вперёд,",
      ruleBKey: "вправо",
      numberLineLabel: "Числовая прямая",
      patternTitle: "Закономерности вычитания целых чисел:",
      patPosPosLabel: "Положительное минус положительное:",
      patPosNegLabel: "Положительное минус отрицательное (результат всегда больше!):",
      patNegPosLabel: "Отрицательное минус положительное:",
      patNegNegLabel: "Отрицательное минус отрицательное:",
      tipProBold: "Полезный совет:",
      tipProBody: "Если встретились два знака минус подряд",
      tipProBody2: ", сразу замените их знаком плюс",
      tipProBody3: ". Два минуса при встрече превращаются в плюс!",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const introTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      secIntroTitle: "Kunci Rahsia Penolakan Nombor Bulat",
      introP1: "Pernahkah anda keliru ketika mengira ",
      introP2: "? Jangan risau, anda tidak keseorangan! Penolakan nombor bulat mungkin kelihatan sukar, tetapi sebenarnya ada ",
      introBold: "satu cara mudah",
      introP3: " yang membantu anda menyelesaikan pelbagai soalan.",
      goldenTrickTitle: "🔑 Petua Emas Penolakan:",
      goldenTrickBody: "Menolak sesuatu nombor sama seperti menambah nombor lawannya!",
      goldenTrickNote: "Tukarkan tanda tolak kepada tambah, kemudian tukarkan tanda nombor yang ditolak kepada lawannya!",
      illustrationBold: "Contoh dalam kehidupan sebenar: ",
      illustrationP: "Bayangkan anda mempunyai $100 dan perlu membayar hutang sebanyak $30. Ini boleh ditulis sebagai ",
      illustrationP2: ". Fikirkannya juga begini: wang anda \"bertambah\" dengan nilai negatif (hutang), iaitu ",
      illustrationMath1: "100 - 30",
      illustrationMath2: "100 + (-30) = 70",
      rememberBold: "Ingat:",
      rememberP: "Pada garis nombor, ",
      rememberPBold: "penolakan = bergerak ke KIRI",
      rememberP2: " sejauh nilai nombor yang ditolak. Ini bertentangan dengan penambahan nombor positif.",
    },
    ja: translations.ja,
    "zh-CN": {
      secIntroTitle: "整数减法的关键秘诀",
      introP1: "计算",
      introP2: "时感到困惑吗？别担心，你并不孤单！整数减法看起来可能有点难，但其实有",
      introBold: "一个简单的方法",
      introP3: "，就能帮助你轻松解决各种题目。",
      goldenTrickTitle: "🔑 减法秘诀：",
      goldenTrickBody: "减去一个数，就等于加上这个数的相反数！",
      goldenTrickNote: "只需把减号改成加号，再把减数的符号取反！",
      illustrationBold: "生活中的例子：",
      illustrationP: "假设你有 $100，需要偿还 $30 的债务。这个情形可以写成",
      illustrationP2: "。也可以理解为：你的钱因为加上负数（债务）而“增加”，也就是",
      illustrationMath1: "100 - 30",
      illustrationMath2: "100 + (-30) = 70",
      rememberBold: "记住：",
      rememberP: "在数轴上，",
      rememberPBold: "减法 = 向左移动",
      rememberP2: "减数所表示的步数。这与加上正数的方向相反。",
    },
    ru: {
      secIntroTitle: "Секрет вычитания целых чисел",
      introP1: "Бывало ли, что вам трудно вычислить ",
      introP2: "? Не волнуйтесь, вы не одиноки! Вычитание целых чисел может показаться сложным, но есть ",
      introBold: "простой приём",
      introP3: ", который поможет решать любые задачи.",
      goldenTrickTitle: "🔑 Главное правило вычитания:",
      goldenTrickBody: "Вычесть число — значит прибавить противоположное ему число!",
      goldenTrickNote: "Замените знак вычитания на сложение, а знак вычитаемого числа поменяйте на противоположный!",
      illustrationBold: "Пример из жизни:",
      illustrationP: "Представьте, что у вас есть $100 и нужно выплатить долг в $30. Это можно записать так ",
      illustrationP2: ". Это также можно представить как «увеличение» суммы на отрицательное число (долг), то есть ",
      illustrationMath1: "100 - 30",
      illustrationMath2: "100 + (-30) = 70",
      rememberBold: "Запомните:",
      rememberP: "На числовой прямой ",
      rememberPBold: "вычитание = движение ВЛЕВО",
      rememberP2: " на число, которое вычитают. Это противоположно сложению положительного числа.",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const exampleOneTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      secContohTitle: "Contoh Soalan dan Penyelesaian",
      badgeEasy: "Mudah",
      ex1Label: "Contoh 1",
      solutionLabel: "PENYELESAIAN:",
      ex1Q: "Hitung hasil ",
      ex1QEnd: " menggunakan garis nombor!",
      ex1S1: "Langkah 1:",
      ex1S1Body: " Mulakan pada titik 0, bergerak 6 unit ke ",
      ex1S1Bold: "kanan",
      ex1S1End: " (kerana 6 ialah nombor positif).",
      ex1S2: "Langkah 2:",
      ex1S2Body: " Dari titik 6, berundur 4 unit ke ",
      ex1S2Bold: "kiri",
      ex1S2End: " (penolakan bermaksud bergerak ke belakang).",
      ex1S3: "Langkah 3: ",
      ex1S3Body: "Kedudukan akhir ialah ",
      ex1S3End: ".",
      ex1VizLabel: "Visualisasi pada Garis Nombor",
      ex1LegRight: "+6 ke kanan",
      ex1LegLeft: "−4 ke kiri",
      ex1LegResult: "hasil = 2",
      ex1Conclusion: "Jadi, ",
    },
    ja: translations.ja,
    "zh-CN": {
      secContohTitle: "例题与解析",
      badgeEasy: "简单",
      ex1Label: "例题 1",
      solutionLabel: "解答：",
      ex1Q: "用数轴计算",
      ex1QEnd: "的结果！",
      ex1S1: "第 1 步：",
      ex1S1Body: "从 0 开始，向",
      ex1S1Bold: "右",
      ex1S1End: "移动 6 个单位（因为 6 是正数）。",
      ex1S2: "第 2 步：",
      ex1S2Body: "从 6 向",
      ex1S2Bold: "左",
      ex1S2End: "移动 4 个单位（减法表示向后移动）。",
      ex1S3: "第 3 步：",
      ex1S3Body: "最终位置是",
      ex1S3End: "。",
      ex1VizLabel: "数轴上的演示",
      ex1LegRight: "+6 向右",
      ex1LegLeft: "−4 向左",
      ex1LegResult: "结果 = 2",
      ex1Conclusion: "因此，",
    },
    ru: {
      secContohTitle: "Примеры с решениями",
      badgeEasy: "Лёгкий",
      ex1Label: "Пример 1",
      solutionLabel: "РЕШЕНИЕ:",
      ex1Q: "Вычислите ",
      ex1QEnd: " с помощью числовой прямой!",
      ex1S1: "Шаг 1:",
      ex1S1Body: " Начните с точки 0 и переместитесь на 6 единиц ",
      ex1S1Bold: "вправо",
      ex1S1End: " (так как 6 — положительное число).",
      ex1S2: "Шаг 2:",
      ex1S2Body: " От точки 6 отсчитайте 4 единицы ",
      ex1S2Bold: "влево",
      ex1S2End: " (вычитание означает движение назад).",
      ex1S3: "Шаг 3: ",
      ex1S3Body: "Конечная точка — ",
      ex1S3End: ".",
      ex1VizLabel: "На числовой прямой",
      ex1LegRight: "+6 вправо",
      ex1LegLeft: "−4 влево",
      ex1LegResult: "результат = 2",
      ex1Conclusion: "Итак, ",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const exampleTwoTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      badgeMedium: "Sederhana",
      ex2Label: "Contoh 2",
      answerLabel: "Jawapan: ",
      ex2Q: "Hitung hasil operasi penolakan berikut:",
      ex2aS1: "Langkah 1:",
      ex2aS1Body: " Tukarkan operasi penolakan kepada penambahan dengan nombor lawan.",
      ex2aS2: "Langkah 2:",
      ex2aS2Body: " Kedua-dua nombor negatif; jumlahkan nilai mutlaknya dan kekalkan tanda negatif.",
      ex2bS1: "Langkah 1:",
      ex2bS1Body: " Apabila dua tanda tolak bertemu, hasilnya menjadi tambah!",
      ex2bS2: "Langkah 2:",
      ex2bS2Body: " Jumlahkan kedua-dua nombor positif.",
    },
    ja: translations.ja,
    "zh-CN": {
      badgeMedium: "中等",
      ex2Label: "例题 2",
      answerLabel: "答案：",
      ex2Q: "计算下列减法：",
      ex2aS1: "第 1 步：",
      ex2aS1Body: "将减法转换为加上相反数。",
      ex2aS2: "第 2 步：",
      ex2aS2Body: "两个数都是负数；将它们的绝对值相加，并保留负号。",
      ex2bS1: "第 1 步：",
      ex2bS1Body: "两个减号相连时变成加号！",
      ex2bS2: "第 2 步：",
      ex2bS2Body: "将两个正数相加。",
    },
    ru: {
      badgeMedium: "Средний",
      ex2Label: "Пример 2",
      answerLabel: "Ответ: ",
      ex2Q: "Вычислите следующие разности:",
      ex2aS1: "Шаг 1:",
      ex2aS1Body: " Замените вычитание сложением противоположного числа.",
      ex2aS2: "Шаг 2:",
      ex2aS2Body: " Оба числа отрицательные: сложите их модули и поставьте знак минус.",
      ex2bS1: "Шаг 1:",
      ex2bS1Body: " Два знака минус подряд превращаются в плюс!",
      ex2bS2: "Шаг 2:",
      ex2bS2Body: " Сложите два положительных числа.",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const exampleThreeTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      badgeHard: "Sukar",
      ex3Label: "Contoh 3: Soalan Cerita",
      ex3QP1: "Seekor ikan lumba-lumba melompat hingga mencapai ketinggian ",
      ex3QP2: " meter di atas paras laut, kemudian menyelam hingga kedalaman ",
      ex3QP3: " meter di bawah permukaan. Berapakah jarak keseluruhan antara titik tertinggi lompatan dengan titik terdalam selaman?",
      ex3ImgAlt: "Ilustrasi ikan lumba-lumba melompat dan menyelam",
      ex3ImgCaption: "Sumber: Ilustrasi garis nombor",
      ex3S1: "Langkah 1:",
      ex3S1Body: " Tetapkan titik rujukan dan nilai bagi setiap kedudukan.",
      ex3Ref0: "Permukaan laut = titik sifar (0)",
      ex3RefUp: "Ketinggian lompatan = ",
      ex3RefUpEnd: " meter (di atas sifar)",
      ex3RefDown: "Kedalaman selaman = ",
      ex3RefDownEnd: " meter (di bawah sifar)",
      ex3S2: "Langkah 2:",
      ex3S2Body: " Hitung jarak = kedudukan atas ditolak kedudukan bawah.",
      ex3S3: "Langkah 3:",
      ex3S3Body: " Gunakan rumus penolakan.",
      ex3DistanceLabel: "Jarak",
      ex3Conclusion: "Jadi, jarak antara titik tertinggi lompatan dengan titik terdalam selaman ialah ",
      ex3ConcEnd: " meter.",
    },
    ja: translations.ja,
    "zh-CN": {
      badgeHard: "困难",
      ex3Label: "例题 3：应用题",
      ex3QP1: "一只海豚跃出海面，达到",
      ex3QP2: "米的高度，然后潜入水中，深度达到",
      ex3QP3: "米。跳跃的最高点与潜水的最低点之间的总距离是多少？",
      ex3ImgAlt: "海豚跃出水面并潜入水中的插图",
      ex3ImgCaption: "来源：数轴示意图",
      ex3S1: "第 1 步：",
      ex3S1Body: "确定参考点和各位置的数值。",
      ex3Ref0: "海平面 = 零点 (0)",
      ex3RefUp: "跳跃高度 =",
      ex3RefUpEnd: "米（零点以上）",
      ex3RefDown: "潜水深度 =",
      ex3RefDownEnd: "米（零点以下）",
      ex3S2: "第 2 步：",
      ex3S2Body: "距离 = 上方位置减去下方位置。",
      ex3S3: "第 3 步：",
      ex3S3Body: "应用减法公式。",
      ex3DistanceLabel: "距离",
      ex3Conclusion: "因此，跳跃的最高点与潜水的最深点之间的距离是",
      ex3ConcEnd: "米。",
    },
    ru: {
      badgeHard: "Сложный",
      ex3Label: "Пример 3: текстовая задача",
      ex3QP1: "Дельфин выпрыгнул на высоту ",
      ex3QP2: " метра над уровнем моря, а затем нырнул на глубину ",
      ex3QP3: " метров ниже поверхности. Каково расстояние между высшей точкой прыжка и самой глубокой точкой погружения?",
      ex3ImgAlt: "Иллюстрация прыжка дельфина и его погружения под воду",
      ex3ImgCaption: "Источник: иллюстрация числовой прямой",
      ex3S1: "Шаг 1:",
      ex3S1Body: " Задайте точку отсчёта и значения для каждого положения.",
      ex3Ref0: "Уровень моря = нулевая отметка (0)",
      ex3RefUp: "Высота прыжка = ",
      ex3RefUpEnd: " метра (выше нуля)",
      ex3RefDown: "Глубина погружения = ",
      ex3RefDownEnd: " метров (ниже нуля)",
      ex3S2: "Шаг 2:",
      ex3S2Body: " Вычислите расстояние: верхнее положение минус нижнее.",
      ex3S3: "Шаг 3:",
      ex3S3Body: " Примените формулу вычитания.",
      ex3DistanceLabel: "Расстояние",
      ex3Conclusion: "Итак, расстояние между высшей точкой прыжка и самой глубокой точкой погружения равно ",
      ex3ConcEnd: " метров.",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const exampleFourTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      badgeBonus: "Bonus",
      ex4Label: "Contoh 4: Penolakan Berantai",
      ex4Q: "Kira ",
      ex4S1: "Langkah 1:",
      ex4S1Body: " Tukarkan semua operasi penolakan kepada penambahan dengan nombor lawan.",
      ex4S2: "Langkah 2:",
      ex4S2Body: " Kira dari kiri ke kanan. Mula-mula, jumlahkan dua nombor negatif:",
      ex4S3: "Langkah 3:",
      ex4S3Body: " Kemudian tambahkan 21:",
    },
    ja: translations.ja,
    "zh-CN": {
      badgeBonus: "拓展",
      ex4Label: "例题 4：连续减法",
      ex4Q: "计算",
      ex4S1: "第 1 步：",
      ex4S1Body: "将所有减法都转换为加上相反数。",
      ex4S2: "第 2 步：",
      ex4S2Body: "从左向右计算。先将两个负数相加：",
      ex4S3: "第 3 步：",
      ex4S3Body: "然后加上 21：",
    },
    ru: {
      badgeBonus: "Бонус",
      ex4Label: "Пример 4: цепочка вычитаний",
      ex4Q: "Вычислите ",
      ex4S1: "Шаг 1:",
      ex4S1Body: " Замените каждое вычитание сложением противоположного числа.",
      ex4S2: "Шаг 2:",
      ex4S2Body: " Вычисляйте слева направо. Сначала сложите два отрицательных числа:",
      ex4S3: "Шаг 3:",
      ex4S3Body: " Затем прибавьте 21:",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const propertiesTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      secSifatTitle: "Sifat-sifat Penolakan Nombor Bulat",
      sifatP: "Penolakan nombor bulat mempunyai sifat penting yang berbeza daripada penambahan. Mari kita pelajarinya satu demi satu:",
      sifat1Badge: "Sifat 1",
      sifat1Title: "Sifat Tertutup",
      sifat1Body: "Hasil penolakan dua nombor integer ialah ",
      sifat1Bold: "nombor integer juga",
      sifat1Body2: ". Operasi ini tidak menghasilkan nombor di luar set integer.",
      sifat1KatexNote: "(Bagi setiap integer a dan b, hasil a − b juga integer)",
      sifat1PosPos: "positif − positif",
      sifat1NegPos: "negatif − positif",
      sifat1NegNeg: "negatif − negatif",
      sifat2Badge: "Sifat 2",
      sifat2Title: "Tidak Komutatif",
      sifat2Body: "Berbeza daripada penambahan, ",
      sifat2Bold: "menukar tertib nombor dalam penolakan akan mengubah hasil",
      sifat2Body2: ".",
      sifat2OrderA: "Tertib asal:",
      sifat2OrderB: "Tertib terbalik:",
      sifat2Note: "Tertib amat penting dalam penolakan!",
      sifat3Badge: "Sifat 3",
      sifat3Title: "Tidak Asosiatif",
      sifat3Body: "Cara ",
      sifat3Bold: "mengelompokkan ",
      sifat3Body2: "nombor dalam operasi penolakan mempengaruhi hasil akhir.",
      sifat3ProofLabel: "Contoh pengesahan:",
      sifat3NotEqual: "TIDAK sama dengan",
      sifat3Note: "Sentiasa lakukan penolakan dari kiri ke kanan!",
      sifat4Badge: "Sifat 4",
      sifat4Title: "Sifar dalam Penolakan",
      sifat4Body: "Menolak sifar daripada sesuatu nombor menghasilkan nombor itu sendiri. Namun, sifar ditolak sesuatu nombor menghasilkan nombor lawannya.",
      sifat4LabelA: "Tolak 0:",
      sifat4LabelB: "0 ditolak:",
      usually: "biasanya",
      and: "dan",
    },
    ja: translations.ja,
    "zh-CN": {
      secSifatTitle: "整数减法的性质",
      sifatP: "整数减法有一些不同于加法的重要性质。让我们逐一学习：",
      sifat1Badge: "性质 1",
      sifat1Title: "封闭性",
      sifat1Body: "两个整数相减的结果",
      sifat1Bold: "仍然是整数",
      sifat1Body2: "。运算结果不会超出整数集合。",
      sifat1KatexNote: "（对于任意整数 a 和 b，a − b 仍是整数）",
      sifat1PosPos: "正数 − 正数",
      sifat1NegPos: "负数 − 正数",
      sifat1NegNeg: "负数 − 负数",
      sifat2Badge: "性质 2",
      sifat2Title: "不满足交换律",
      sifat2Body: "与加法不同，",
      sifat2Bold: "交换减法中两个数的顺序会改变结果",
      sifat2Body2: "。",
      sifat2OrderA: "原来的顺序：",
      sifat2OrderB: "交换后的顺序：",
      sifat2Note: "减法中顺序非常重要！",
      sifat3Badge: "性质 3",
      sifat3Title: "不满足结合律",
      sifat3Body: "减法中数字的",
      sifat3Bold: "分组方式",
      sifat3Body2: "会影响最终结果。",
      sifat3ProofLabel: "验证示例：",
      sifat3NotEqual: "不等于",
      sifat3Note: "减法要始终从左向右计算！",
      sifat4Badge: "性质 4",
      sifat4Title: "减法中的零",
      sifat4Body: "一个数减去零，结果仍是这个数；而零减去一个数，结果是这个数的相反数。",
      sifat4LabelA: "减去 0：",
      sifat4LabelB: "0 减去：",
      usually: "通常",
      and: "和",
    },
    ru: {
      secSifatTitle: "Свойства вычитания целых чисел",
      sifatP: "Вычитание целых чисел обладает важными свойствами, отличными от сложения. Рассмотрим их по порядку:",
      sifat1Badge: "Свойство 1",
      sifat1Title: "Замкнутость",
      sifat1Body: "Разность двух целых чисел ",
      sifat1Bold: "всегда является целым числом",
      sifat1Body2: ". Результат этой операции не выходит за пределы множества целых чисел.",
      sifat1KatexNote: "(Для любых целых a и b разность a − b также является целым числом)",
      sifat1PosPos: "положительное − положительное",
      sifat1NegPos: "отрицательное − положительное",
      sifat1NegNeg: "отрицательное − отрицательное",
      sifat2Badge: "Свойство 2",
      sifat2Title: "Некоммутативность",
      sifat2Body: "В отличие от сложения, ",
      sifat2Bold: "перестановка чисел при вычитании меняет результат",
      sifat2Body2: ".",
      sifat2OrderA: "Исходный порядок:",
      sifat2OrderB: "Обратный порядок:",
      sifat2Note: "При вычитании порядок чисел очень важен!",
      sifat3Badge: "Свойство 3",
      sifat3Title: "Неассоциативность",
      sifat3Body: "Способ ",
      sifat3Bold: "группировки ",
      sifat3Body2: "чисел при вычитании влияет на результат.",
      sifat3ProofLabel: "Проверочный пример:",
      sifat3NotEqual: "НЕ равно",
      sifat3Note: "Всегда выполняйте вычитание слева направо!",
      sifat4Badge: "Свойство 4",
      sifat4Title: "Ноль при вычитании",
      sifat4Body: "Если из числа вычесть ноль, получится само число. Если из нуля вычесть число, получится противоположное ему число.",
      sifat4LabelA: "Вычесть 0:",
      sifat4LabelB: "0 минус:",
      usually: "обычно",
      and: "и",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const reviewTranslations = {
    id: translations.id,
    en: translations.en,
    "ms-MY": {
      secKesimpulanTitle: "Kesimpulan dan Petua",
      cara1Title: "Cara 1 — Gunakan Garis Nombor",
      cara1Body: "Bayangkan anda berdiri di titik permulaan pada garis nombor. Arah pergerakan menentukan hasilnya:",
      cara1SubNeg: "Tolak Nombor Negatif",
      cara1SubNegMath: " = bergerak ke ",
      cara1SubNegKey: "kanan",
      cara1SubNegEx: "Contoh: 4 − (−3) → bergerak 3 langkah ke kanan",
      cara1SubPos: "Tolak Nombor Positif",
      cara1SubPosMath: " = berundur ke ",
      cara1SubPosKey: "kiri",
      cara1SubPosEx: "Contoh: 6 − 4 → berundur 4 langkah ke kiri",
      cara1StepsLabel: "Langkah-langkah:",
      cara1Step1: "① Mula daripada nombor pertama",
      cara1Step2: "② Berundur mengikut nombor yang ditolak",
      cara1Step3: "③ Kedudukan akhir = hasil",
      cara2Title: "Cara 2 — Tukar kepada Penambahan",
      cara2PosPos: "Positif − Positif",
      cara2PosNeg: "Positif − Negatif",
      cara2NegPos: "Negatif − Positif",
      cara2NegNeg: "Negatif − Negatif",
      cara2ExPosPos: "Contoh: 8 − 3 = 8 + (−3) = 5",
      cara2ExPosNeg: "Contoh: 4 − (−6) = 4 + 6 = 10",
      cara2ExNegPos: "Contoh: −5 − 3 = −(5+3) = −8",
      cara2ExNegNeg: "Contoh: −7 − (−2) = −7+2 = −5",
      sumPropTitle: "📋 Ringkasan Sifat Penolakan",
      sumClosed: "Tertutup: ",
      sumClosedDesc: "Hasil sentiasa nombor integer",
      sumNotComm: "Tidak Komutatif: ",
      sumNotAssoc: "Tidak Asosiatif: ",
      sumZero: "Sifat Sifar: ",
      tipsTitle: "Petua Menukar Penolakan kepada Penambahan",
      tipsBody: "Dengan menukar penolakan kepada penambahan, pengiraan menjadi lebih mudah dan konsisten. Ingat satu peraturan ini:",
      tipsQuote: "\"Tukar tanda operasi, kemudian terbalikkan tanda nombor yang ditolak!\"",
      summaryTitle: "➖ RUMUSAN LENGKAP",
      summarySubtitle: "Penolakan Nombor Bulat — Tingkatan 1",
      sum1Title: "Peraturan Penolakan Nombor Bulat",
      sum1Rules: [
        { label: "Peraturan utama: a − b = a + (−b)", desc: "Setiap penolakan boleh ditukar kepada penambahan nombor lawan bagi nombor yang ditolak.", color: "from-orange-900/70 to-orange-800/30 border-orange-500/50 text-orange-200" },
        { label: "(+) − (+): tolak nombor positif", desc: "Tukarkan dahulu kepada a + (−b). Bandingkan nilai mutlak kedua-dua sebutan; sebutan dengan nilai mutlak lebih besar menentukan tanda hasil. Contoh: 5 − 8 = 5 + (−8) = −3", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
        { label: "(−) − (−): tolak nombor negatif", desc: "Menolak nombor negatif sama seperti menambah nombor positif. Contoh: (−5) − (−3) = (−5) + 3 = −2", color: "from-green-900/70 to-green-800/30 border-green-500/50 text-green-200" },
        { label: "Penolakan tidak komutatif", desc: "a − b ≠ b − a (biasanya). Tertib sangat penting! Contoh: 7 − 3 = 4, tetapi 3 − 7 = −4", color: "from-red-900/70 to-red-800/30 border-red-500/50 text-red-200" },
        { label: "Garis nombor: penolakan = berundur", desc: "Menolak nombor positif = bergerak ke kiri. Menolak nombor negatif = bergerak ke kanan.", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      ],
      sum2Title: "Petua dan Trik Penolakan",
      sum2Tips: [
        { icon: "🔄", tip: "Sentiasa tukar penolakan → penambahan", detail: "Tukar a − b kepada a + (−b) dahulu, kemudian gunakan peraturan penambahan. Ini cara yang paling selamat!", color: "bg-orange-900/30 border-orange-500/30" },
        { icon: "⚠️", tip: "Berhati-hati dengan dua tanda negatif", detail: "a − (−b) = a + b. Dua tanda tolak berturut-turut menjadi tambah! Contoh: 5 − (−3) = 5 + 3 = 8.", color: "bg-red-900/30 border-red-500/30" },
        { icon: "🎯", tip: "Semak tanda hasil menggunakan nilai mutlak", detail: "Selepas menukar penolakan kepada penambahan, bandingkan nilai mutlak kedua-dua sebutan. Tolak yang lebih kecil daripada yang lebih besar, kemudian gunakan tanda sebutan dengan nilai mutlak lebih besar.", color: "bg-yellow-900/30 border-yellow-500/30" },
        { icon: "✅", tip: "Semak dengan penambahan songsang", detail: "Jika a − b = c, maka c + b mestilah sama dengan a. Gunakan cara ini untuk menyemak jawapan!", color: "bg-green-900/30 border-green-500/30" },
      ],
      conclusionFinal: "KESIMPULAN",
      conclusionBody: "Penolakan nombor bulat sebenarnya ",
      conclusionBold: "ialah penambahan yang terselindung",
      conclusionBody2: "! Ingat satu rumus ajaib ini: ",
      conclusionFormula: "a − b = a + (−b)",
      conclusionBody3: ". Tukarkan semua penolakan kepada penambahan dan anda tidak perlu menghafal peraturan baharu!",
      tags: ["a − b = a + (−b)", "Dua Tolak = Tambah", "Tidak Komutatif", "Garis Nombor", "Nilai Mutlak"],
      nextLabel: "🚀 Sedia untuk belajar Pendaraban Nombor Bulat!",
      backBtn: "Kembali ke Senarai Bahan",
    },
    ja: translations.ja,
    "zh-CN": {
      secKesimpulanTitle: "总结与技巧",
      cara1Title: "方法 1 — 使用数轴",
      cara1Body: "想象你站在数轴的起点。移动的方向决定计算结果：",
      cara1SubNeg: "减去负数",
      cara1SubNegMath: "＝向",
      cara1SubNegKey: "右",
      cara1SubNegEx: "例：4 − (−3) → 向右移动 3 步",
      cara1SubPos: "减去正数",
      cara1SubPosMath: "＝向",
      cara1SubPosKey: "左",
      cara1SubPosEx: "例：6 − 4 → 向左退 4 步",
      cara1StepsLabel: "步骤：",
      cara1Step1: "① 从第一个数开始",
      cara1Step2: "② 按照减数的方向移动",
      cara1Step3: "③ 最终位置 = 结果",
      cara2Title: "方法 2 — 转换为加法",
      cara2PosPos: "正数 − 正数",
      cara2PosNeg: "正数 − 负数",
      cara2NegPos: "负数 − 正数",
      cara2NegNeg: "负数 − 负数",
      cara2ExPosPos: "例：8 − 3 = 8 + (−3) = 5",
      cara2ExPosNeg: "例：4 − (−6) = 4 + 6 = 10",
      cara2ExNegPos: "例：−5 − 3 = −(5+3) = −8",
      cara2ExNegNeg: "例：−7 − (−2) = −7+2 = −5",
      sumPropTitle: "📋 减法性质总结",
      sumClosed: "封闭性：",
      sumClosedDesc: "结果始终是整数",
      sumNotComm: "不满足交换律：",
      sumNotAssoc: "不满足结合律：",
      sumZero: "零的性质：",
      tipsTitle: "将减法转换为加法的技巧",
      tipsBody: "将减法转换为加法，计算会更简单、更一致。记住这一条规则：",
      tipsQuote: "“改变运算符号，并将减数的符号取反！”",
      summaryTitle: "➖ 完整总结",
      summarySubtitle: "整数减法 — 七年级",
      sum1Title: "整数减法规则",
      sum1Rules: [
        { label: "核心规则：a − b = a + (−b)", desc: "每个减法都可以转换为加上减数的相反数。", color: "from-orange-900/70 to-orange-800/30 border-orange-500/50 text-orange-200" },
        { label: "(+) − (+)：减去正数", desc: "先改写为 a + (−b)，再比较两项的绝对值；绝对值较大的项决定结果的符号。例：5 − 8 = 5 + (−8) = −3", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
        { label: "(−) − (−)：减去负数", desc: "减去负数等于加上正数。例：(−5) − (−3) = (−5) + 3 = −2", color: "from-green-900/70 to-green-800/30 border-green-500/50 text-green-200" },
        { label: "减法不满足交换律", desc: "a − b ≠ b − a（通常不相等）。顺序很重要！例：7 − 3 = 4，但 3 − 7 = −4", color: "from-red-900/70 to-red-800/30 border-red-500/50 text-red-200" },
        { label: "数轴：减法表示后退", desc: "减去正数 = 向左移动。减去负数 = 向右移动。", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      ],
      sum2Title: "减法小技巧",
      sum2Tips: [
        { icon: "🔄", tip: "先将减法转换为加法", detail: "先把 a − b 改写为 a + (−b)，再使用加法规则。这是最稳妥的方法！", color: "bg-orange-900/30 border-orange-500/30" },
        { icon: "⚠️", tip: "注意连续出现的两个负号", detail: "a − (−b) = a + b。两个连续的减号会变成加号！例：5 − (−3) = 5 + 3 = 8。", color: "bg-red-900/30 border-red-500/30" },
        { icon: "🎯", tip: "用绝对值判断结果的符号", detail: "先把减法改写成加法，再比较两个加数的绝对值。用较大的绝对值减去较小的，并取绝对值较大项的符号。", color: "bg-yellow-900/30 border-yellow-500/30" },
        { icon: "✅", tip: "用逆向加法验证", detail: "如果 a − b = c，那么 c + b 应该等于 a。用这个关系检查答案！", color: "bg-green-900/30 border-green-500/30" },
      ],
      conclusionFinal: "结论",
      conclusionBody: "整数减法其实",
      conclusionBold: "本质上是一种加法",
      conclusionBody2: "！只要记住一个公式：",
      conclusionFormula: "a − b = a + (−b)",
      conclusionBody3: "。把所有减法都转换为加法，就不必再记新的规则！",
      tags: ["a − b = a + (−b)", "减去负数等于加正数", "不满足交换律", "数轴", "绝对值"],
      nextLabel: "🚀 准备学习整数乘法！",
      backBtn: "返回教材列表",
    },
    ru: {
      secKesimpulanTitle: "Итоги и советы",
      cara1Title: "Способ 1 — числовая прямая",
      cara1Body: "Представьте, что вы стоите в начальной точке числовой прямой. Направление движения определяет результат:",
      cara1SubNeg: "Вычитание отрицательного числа",
      cara1SubNegMath: " — движение ",
      cara1SubNegKey: "вправо",
      cara1SubNegEx: "Пример: 4 − (−3) → на 3 шага вправо",
      cara1SubPos: "Вычитание положительного числа",
      cara1SubPosMath: " — движение ",
      cara1SubPosKey: "влево",
      cara1SubPosEx: "Пример: 6 − 4 → на 4 шага влево",
      cara1StepsLabel: "Шаги:",
      cara1Step1: "① Начните с первого числа",
      cara1Step2: "② Переместитесь на число шагов, равное вычитаемому",
      cara1Step3: "③ Конечная точка = результат",
      cara2Title: "Способ 2 — замена вычитания сложением",
      cara2PosPos: "Положительное − положительное",
      cara2PosNeg: "Положительное − отрицательное",
      cara2NegPos: "Отрицательное − положительное",
      cara2NegNeg: "Отрицательное − отрицательное",
      cara2ExPosPos: "Пример: 8 − 3 = 8 + (−3) = 5",
      cara2ExPosNeg: "Пример: 4 − (−6) = 4 + 6 = 10",
      cara2ExNegPos: "Пример: −5 − 3 = −(5+3) = −8",
      cara2ExNegNeg: "Пример: −7 − (−2) = −7+2 = −5",
      sumPropTitle: "📋 Свойства вычитания: кратко",
      sumClosed: "Замкнутость: ",
      sumClosedDesc: "результат всегда является целым числом",
      sumNotComm: "Некоммутативность: ",
      sumNotAssoc: "Неассоциативность: ",
      sumZero: "Ноль: ",
      tipsTitle: "Как заменить вычитание сложением",
      tipsBody: "Если заменить вычитание сложением, вычисления станут проще и последовательнее. Запомните одно правило:",
      tipsQuote: "«Замените вычитание сложением и измените знак вычитаемого!»",
      summaryTitle: "➖ КРАТКИЕ ИТОГИ",
      summarySubtitle: "Вычитание целых чисел — 7 класс",
      sum1Title: "Правила вычитания целых чисел",
      sum1Rules: [
        { label: "Главное правило: a − b = a + (−b)", desc: "Любое вычитание можно заменить сложением числа, противоположного вычитаемому.", color: "from-orange-900/70 to-orange-800/30 border-orange-500/50 text-orange-200" },
        { label: "(+) − (+): вычитание положительного числа", desc: "Сначала замените выражение на a + (−b), затем сравните модули слагаемых: знак слагаемого с большим модулем определяет знак результата. Пример: 5 − 8 = 5 + (−8) = −3", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
        { label: "(−) − (−): вычитание отрицательного числа", desc: "Вычесть отрицательное число — значит прибавить положительное. Пример: (−5) − (−3) = (−5) + 3 = −2", color: "from-green-900/70 to-green-800/30 border-green-500/50 text-green-200" },
        { label: "Вычитание некоммутативно", desc: "a − b ≠ b − a (обычно). Порядок чисел важен! Пример: 7 − 3 = 4, но 3 − 7 = −4", color: "from-red-900/70 to-red-800/30 border-red-500/50 text-red-200" },
        { label: "Числовая прямая: вычитание — шаг назад", desc: "Вычитание положительного числа — шаг влево. Вычитание отрицательного — шаг вправо.", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      ],
      sum2Title: "Полезные советы по вычитанию",
      sum2Tips: [
        { icon: "🔄", tip: "Всегда заменяйте вычитание сложением", detail: "Сначала замените a − b на a + (−b), затем примените правила сложения. Это самый надёжный способ!", color: "bg-orange-900/30 border-orange-500/30" },
        { icon: "⚠️", tip: "Следите за двумя минусами подряд", detail: "a − (−b) = a + b. Два знака минус подряд превращаются в плюс! Пример: 5 − (−3) = 5 + 3 = 8.", color: "bg-red-900/30 border-red-500/30" },
        { icon: "🎯", tip: "Определяйте знак по модулям", detail: "Сначала замените вычитание сложением, затем сравните модули слагаемых. Вычтите меньший модуль из большего и поставьте знак слагаемого с большим модулем.", color: "bg-yellow-900/30 border-yellow-500/30" },
        { icon: "✅", tip: "Проверяйте обратным сложением", detail: "Если a − b = c, то c + b должно равняться a. Используйте это для проверки ответа!", color: "bg-green-900/30 border-green-500/30" },
      ],
      conclusionFinal: "ВЫВОД",
      conclusionBody: "Вычитание целых чисел — это ",
      conclusionBold: "сложение в другой форме",
      conclusionBody2: "! Запомните одну формулу: ",
      conclusionFormula: "a − b = a + (−b)",
      conclusionBody3: ". Заменяйте вычитание сложением — и не придётся запоминать новые правила!",
      tags: ["a − b = a + (−b)", "Минус на минус — плюс", "Некоммутативность", "Числовая прямая", "Модуль"],
      nextLabel: "🚀 Готовы перейти к умножению целых чисел!",
      backBtn: "Вернуться к списку материалов",
    },
  } satisfies Record<Language, Partial<typeof translations.id>>;

  const baseContent: typeof translations.id = pickLang(translations, language);
  const conceptContent: Partial<typeof translations.id> = pickLang(conceptTranslations, language);
  const introContent: Partial<typeof translations.id> = pickLang(introTranslations, language);
  const exampleOneContent: Partial<typeof translations.id> = pickLang(exampleOneTranslations, language);
  const exampleTwoContent: Partial<typeof translations.id> = pickLang(exampleTwoTranslations, language);
  const exampleThreeContent: Partial<typeof translations.id> = pickLang(exampleThreeTranslations, language);
  const exampleFourContent: Partial<typeof translations.id> = pickLang(exampleFourTranslations, language);
  const propertiesContent: Partial<typeof translations.id> = pickLang(propertiesTranslations, language);
  const reviewContent: Partial<typeof translations.id> = pickLang(reviewTranslations, language);
  const c: typeof translations.id = {
    ...baseContent,
    ...conceptContent,
    ...introContent,
    ...exampleOneContent,
    ...exampleTwoContent,
    ...exampleThreeContent,
    ...exampleFourContent,
    ...propertiesContent,
    ...reviewContent,
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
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
                  {c.introP1}<InlineMath math="5 - (-3)" />{c.introP2}<strong className="text-primary">{c.introBold}</strong>{c.introP3}
                </p>

                <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/40 rounded-lg p-4">
                  <p className="font-body text-sm font-bold text-yellow-300 mb-2">{c.goldenTrickTitle}</p>
                  <p className="font-body text-sm text-yellow-100 leading-relaxed">
                    <strong>{c.goldenTrickBody}</strong>
                  </p>
                  <div className="bg-slate-900/50 rounded p-3 mt-3">
                    <BlockMath math="a - b = a + (-b)" />
                  </div>
                  <p className="font-body text-xs text-yellow-200/70 mt-2">
                    {c.goldenTrickNote}
                  </p>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200 leading-relaxed">
                      <strong>{c.illustrationBold}</strong>{c.illustrationP}<InlineMath math={c.illustrationMath1} />{c.illustrationP2}<InlineMath math={c.illustrationMath2} />.
                  </p>
                </div>

                <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                  <p className="font-body text-sm text-accent leading-relaxed">
                    <strong>{c.rememberBold}</strong>{c.rememberP}<strong className="text-white">{c.rememberPBold}</strong>{c.rememberP2}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Section: Konsep */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("konsep")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-green-400" />
                <span className="font-body font-semibold text-white">{c.secKonsepTitle}</span>
              </div>
              {expandedSections.includes("konsep") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("konsep") && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {c.konsepP}{" "}<strong className="text-primary">{c.konsepBold}</strong>{c.konsepP2}{" "}
                  <strong className="text-red-400">{c.konsepBoldRed}</strong>{c.konsepP3}
                </p>

                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-red-300 mb-2">{c.ruleTitle}</p>
                  <ul className="font-body text-sm text-red-200 space-y-1">
                    <li><strong>{c.ruleA}</strong> {c.ruleADesc} <strong>{c.ruleAKey}</strong></li>
                    <li><strong>{c.ruleB}</strong> {c.ruleBDesc} <strong>{c.ruleBKey}</strong></li>
                  </ul>
                </div>

                <div className="bg-slate-900/60 rounded-xl p-4 border border-yellow-500/20">
                  <p className={`text-xs text-center mb-2 font-body ${lightMode ? "text-foreground/60" : "text-yellow-300/70"}`}>{c.numberLineLabel}</p>
                  <NumberLineSVG lightMode={lightMode} />
                </div>

                <SubtractionConceptSVG lightMode={lightMode} />

                <InteraktifPengurangan lightMode={lightMode} />

                <PolaPercobaanKurang lightMode={lightMode} />

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 mt-4">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-3">{c.patternTitle}</p>
                  <div className="space-y-3">
                    <div className="bg-slate-900/50 rounded p-3 border border-green-500/20">
                      <p className="text-white/70 text-xs mb-1">{c.patPosPosLabel}</p>
                      <BlockMath math="a - b = a + (-b)" />
                    </div>
                    <div className="bg-slate-900/50 rounded p-3 border border-cyan-500/20">
                      <p className="text-white/70 text-xs mb-1">{c.patPosNegLabel}</p>
                      <BlockMath math="a - (-b) = a + b" />
                    </div>
                    <div className="bg-slate-900/50 rounded p-3">
                      <p className="text-white/70 text-xs mb-1">{c.patNegPosLabel}</p>
                      <BlockMath math="-a - b = -a + (-b) = -(a + b)" />
                    </div>
                    <div className="bg-slate-900/50 rounded p-3">
                      <p className="text-white/70 text-xs mb-1">{c.patNegNegLabel}</p>
                      <BlockMath math="-a - (-b) = -a + b" />
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200 leading-relaxed">
                    <strong>{c.tipProBold}</strong>{" "}{c.tipProBody}{" "}
                    <InlineMath math="- (-)" />{c.tipProBody2}{" "}
                    <InlineMath math="+" />{c.tipProBody3}
                  </p>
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

                {/* Contoh 1 - Mudah */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{c.badgeEasy}</span>
                    <span className="font-body font-semibold text-white">{c.ex1Label}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">
                      {c.ex1Q}<InlineMath math="6 - 4" />{c.ex1QEnd}
                    </p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{c.ex1S1}</strong>{c.ex1S1Body}<strong className="text-green-400">{c.ex1S1Bold}</strong>{c.ex1S1End}</p>
                      <p><strong>{c.ex1S2}</strong>{c.ex1S2Body}<strong className="text-red-400">{c.ex1S2Bold}</strong>{c.ex1S2End}</p>
                      <p><strong>{c.ex1S3}</strong>{c.ex1S3Body}<strong className="text-cyan-300">2</strong>{c.ex1S3End}</p>

                      <div className="bg-slate-900/60 rounded-xl p-3 border border-yellow-500/20 mt-2">
                        <p className="text-yellow-300/70 text-xs text-center mb-1 font-body">{c.ex1VizLabel}</p>
                        <NumberLineContoh1SVG />
                        <div className="flex flex-wrap gap-3 justify-center mt-1 text-xs font-body">
                          <span className="flex items-center gap-1"><span className="inline-block w-6 h-0.5 bg-green-400"></span> {c.ex1LegRight}</span>
                          <span className="flex items-center gap-1"><span className="inline-block w-6 h-0.5 bg-red-400"></span> {c.ex1LegLeft}</span>
                          <span className="flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-full border-2 border-cyan-300"></span> {c.ex1LegResult}</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/50 rounded p-3 mt-2">
                        <BlockMath math="6 - 4 = 6 + (-4) = 2" />
                      </div>
                      <p className="text-primary font-semibold">{c.ex1Conclusion}<InlineMath math="6 - 4 = 2" /></p>
                    </div>
                  </div>
                </div>

                {/* Contoh 2 - Sedang */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{c.badgeMedium}</span>
                    <span className="font-body font-semibold text-white">{c.ex2Label}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">{c.ex2Q}</p>
                    <div className="space-y-1 ml-4">
                      <p className="text-white/80">a. <InlineMath math="-8 - 12" /></p>
                      <p className="text-white/80">b. <InlineMath math="6 - (-10)" /></p>
                    </div>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-4 font-body text-sm text-white/80">
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">a. <InlineMath math="-8 - 12" /></p>
                        <p className="mb-1"><strong>{c.ex2aS1}</strong>{c.ex2aS1Body}</p>
                        <BlockMath math="-8 - 12 = -8 + (-12)" />
                        <p className="mb-1"><strong>{c.ex2aS2}</strong>{c.ex2aS2Body}</p>
                        <BlockMath math="-8 + (-12) = -(8 + 12) = -20" />
                        <p className="text-primary font-semibold">{c.answerLabel}<InlineMath math="-20" /></p>
                      </div>
                      <div className="bg-slate-900/30 rounded p-3">
                        <p className="font-semibold text-white mb-2">b. <InlineMath math="6 - (-10)" /></p>
                        <p className="mb-1"><strong>{c.ex2bS1}</strong>{c.ex2bS1Body}</p>
                        <BlockMath math="6 - (-10) = 6 + 10" />
                        <p className="mb-1"><strong>{c.ex2bS2}</strong>{c.ex2bS2Body}</p>
                        <BlockMath math="6 + 10 = 16" />
                        <p className="text-primary font-semibold">{c.answerLabel}<InlineMath math="16" /></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contoh 3 - Sulit */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{c.badgeHard}</span>
                    <span className="font-body font-semibold text-white">{c.ex3Label}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">
                      {c.ex3QP1}<InlineMath math="3" />{c.ex3QP2}<InlineMath math="7" />{c.ex3QP3}
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{c.ex3S1}</strong>{c.ex3S1Body}</p>
                      <ul className="ml-4 space-y-1 text-white/70">
                        <li>{c.ex3Ref0}</li>
                        <li>{c.ex3RefUp}<InlineMath math="+3" />{c.ex3RefUpEnd}</li>
                        <li>{c.ex3RefDown}<InlineMath math="-7" />{c.ex3RefDownEnd}</li>
                      </ul>

                      <figure className="flex flex-col items-center gap-2">
                        <img
                          src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795828431/lumba-lumba-pengurangan_cbzwqc.png"
                          alt={c.ex3ImgAlt}
                          className="w-full max-w-xl rounded-lg shadow-lg border border-white/10"
                        />
                        <figcaption className="font-body text-xs text-white/60 text-center italic max-w-xl">
                          {c.ex3ImgCaption}
                        </figcaption>
                      </figure>

                      <p><strong>{c.ex3S2}</strong>{c.ex3S2Body}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{c.ex3DistanceLabel} = <InlineMath math="3 - (-7)" /></p>
                      </div>
                      <p><strong>{c.ex3S3}</strong>{c.ex3S3Body}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="3 - (-7) = 3 + 7 = 10" />
                      </div>
                      <p className="text-primary font-semibold">{c.ex3Conclusion}<InlineMath math="10" />{c.ex3ConcEnd}</p>
                    </div>
                  </div>
                </div>

                {/* Contoh 4 - Bonus */}
                <div className="border-l-4 border-purple-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-2 py-1 rounded">{c.badgeBonus}</span>
                    <span className="font-body font-semibold text-white">{c.ex4Label}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-2">
                      {c.ex4Q}<InlineMath math="-14 - 15 - (-21)" />
                    </p>
                  </div>
                  <div className="bg-purple-500/5 border border-purple-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-purple-400 mb-3">{c.solutionLabel}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{c.ex4S1}</strong>{c.ex4S1Body}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="-14 - 15 - (-21) = -14 + (-15) + 21" />
                      </div>
                      <p><strong>{c.ex4S2}</strong>{c.ex4S2Body}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="-14 + (-15) = -(14 + 15) = -29" />
                      </div>
                      <p><strong>{c.ex4S3}</strong>{c.ex4S3Body}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="-29 + 21 = -(29 - 21) = -8" />
                      </div>
                      <p className="text-primary font-semibold">{c.answerLabel}<InlineMath math="-8" /></p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Section: Sifat-sifat */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("sifat")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <List className="w-5 h-5 text-blue-400" />
                <span className="font-body font-semibold text-white">{c.secSifatTitle}</span>
              </div>
              {expandedSections.includes("sifat") ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>
            {expandedSections.includes("sifat") && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/70 leading-relaxed">{c.sifatP}</p>

                {/* Sifat 1: Tertutup */}
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-orange-500/30 text-orange-200 text-xs font-bold px-2 py-0.5 rounded-full">{c.sifat1Badge}</span>
                    <p className="font-body text-sm font-bold text-orange-300">{c.sifat1Title}</p>
                  </div>
                  <p className="font-body text-sm text-white/70 mb-3">
                    {c.sifat1Body}<strong className="text-white">{c.sifat1Bold}</strong>{c.sifat1Body2}
                  </p>
                  <div className="bg-slate-900/60 rounded-lg p-3 text-center mb-2">
                    <BlockMath math="\forall\, a, b \in \mathbb{Z},\quad a - b \in \mathbb{Z}" />
                  </div>
                  <p className="font-body text-xs text-white/50 text-center mb-2">{c.sifat1KatexNote}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="bg-slate-900/40 rounded-lg p-2 text-center">
                      <p className="font-body text-xs text-white/60 mb-1">{c.sifat1PosPos}</p>
                      <InlineMath math="12 - 17 = -5 \in \mathbb{Z}" />
                    </div>
                    <div className="bg-slate-900/40 rounded-lg p-2 text-center">
                      <p className="font-body text-xs text-white/60 mb-1">{c.sifat1NegPos}</p>
                      <InlineMath math="-6 - 10 = -16 \in \mathbb{Z}" />
                    </div>
                    <div className="bg-slate-900/40 rounded-lg p-2 text-center">
                      <p className="font-body text-xs text-white/60 mb-1">{c.sifat1NegNeg}</p>
                      <InlineMath math="-2 - (-9) = 7 \in \mathbb{Z}" />
                    </div>
                  </div>
                </div>

                {/* Sifat 2: Tidak Komutatif */}
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-red-500/30 text-red-200 text-xs font-bold px-2 py-0.5 rounded-full">{c.sifat2Badge}</span>
                    <p className="font-body text-sm font-bold text-red-300">{c.sifat2Title}</p>
                  </div>
                  <p className="font-body text-sm text-white/70 mb-3">
                    {c.sifat2Body}<strong className="text-white">{c.sifat2Bold}</strong>{c.sifat2Body2}
                  </p>
                  <div className="bg-slate-900/60 rounded-lg p-3 text-center mb-2">
                    <p><InlineMath math="a - b \neq b - a" /> ({c.usually})</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="bg-slate-900/40 rounded-lg p-2 text-center">
                      <p className="font-body text-xs text-red-300/80 mb-1">{c.sifat2OrderA}</p>
                      <InlineMath math="8 - 3 = 5" />
                    </div>
                    <div className="bg-slate-900/40 rounded-lg p-2 text-center">
                      <p className="font-body text-xs text-red-300/80 mb-1">{c.sifat2OrderB}</p>
                      <InlineMath math="3 - 8 = -5 \neq 5" />
                    </div>
                  </div>
                  <p className="font-body text-xs text-red-200/70 mt-2 text-center">{c.sifat2Note}</p>
                </div>

                {/* Sifat 3: Tidak Asosiatif */}
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-purple-500/30 text-purple-200 text-xs font-bold px-2 py-0.5 rounded-full">{c.sifat3Badge}</span>
                    <p className="font-body text-sm font-bold text-purple-300">{c.sifat3Title}</p>
                  </div>
                  <p className="font-body text-sm text-white/70 mb-3">
                    {c.sifat3Body}<strong className="text-white">{c.sifat3Bold}</strong>{c.sifat3Body2}
                  </p>
                  <div className="bg-slate-900/60 rounded-lg p-3 text-center mb-2">
                    <p><InlineMath math="(a - b) - c \neq a - (b - c)" /> ({c.usually})</p>
                  </div>
                  <div className="bg-slate-900/40 rounded-lg p-3 mt-1">
                    <p className="font-body text-xs text-white/60 mb-2 text-center">{c.sifat3ProofLabel}</p>
                    <div className="space-y-1 text-center">
                      <div><InlineMath math="(10 - 5) - 2 = 5 - 2 = 3" /></div>
                      <div className="text-white/40 text-xs">{c.sifat3NotEqual}</div>
                      <div><InlineMath math="10 - (5 - 2) = 10 - 3 = 7" /></div>
                    </div>
                  </div>
                  <p className="font-body text-xs text-purple-200/70 mt-2 text-center">{c.sifat3Note}</p>
                </div>

                {/* Sifat 4: Identitas Kanan */}
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-green-500/30 text-green-200 text-xs font-bold px-2 py-0.5 rounded-full">{c.sifat4Badge}</span>
                    <p className="font-body text-sm font-bold text-green-300">{c.sifat4Title}</p>
                  </div>
                  <p className="font-body text-sm text-white/70 mb-3">{c.sifat4Body}</p>
                  <div className="bg-slate-900/60 rounded-lg p-3 text-center mb-2">
                    <p className="flex items-center justify-center flex-wrap gap-2">
                      <InlineMath math="a - 0 = a" />
                      <span>{c.and}</span>
                      <InlineMath math="0 - a = -a" />
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="bg-slate-900/40 rounded-lg p-2 text-center">
                      <p className="font-body text-xs text-green-300/80 mb-1">{c.sifat4LabelA}</p>
                      <InlineMath math="9 - 0 = 9" />
                    </div>
                    <div className="bg-slate-900/40 rounded-lg p-2 text-center">
                      <p className="font-body text-xs text-green-300/80 mb-1">{c.sifat4LabelB}</p>
                      <InlineMath math="0 - 9 = -9" />
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Section: Kesimpulan dan Tips */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("kesimpulan")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-yellow-300" />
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

                {/* Cara 1 */}
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <p className="font-body text-sm font-bold text-red-300 mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4" /> {c.cara1Title}
                  </p>
                  <p className="font-body text-sm text-white/80 mb-3 leading-relaxed">{c.cara1Body}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-green-500/10 border border-green-500/40 rounded-lg p-3 text-center">
                      <p className="text-green-300 text-2xl font-bold mb-1">→</p>
                      <p className="font-body text-sm font-semibold text-green-300">{c.cara1SubNeg}</p>
                      <p className="font-body text-xs text-green-200/80 mt-1"><InlineMath math="a - (-b)" />{c.cara1SubNegMath}<strong>{c.cara1SubNegKey}</strong></p>
                      <p className="font-body text-xs text-white/50 mt-2 italic">{c.cara1SubNegEx}</p>
                    </div>
                    <div className="bg-red-500/10 border border-red-500/40 rounded-lg p-3 text-center">
                      <p className="text-red-300 text-2xl font-bold mb-1">←</p>
                      <p className="font-body text-sm font-semibold text-red-300">{c.cara1SubPos}</p>
                      <p className="font-body text-xs text-red-200/80 mt-1"><InlineMath math="a - b" />{c.cara1SubPosMath}<strong>{c.cara1SubPosKey}</strong></p>
                      <p className="font-body text-xs text-white/50 mt-2 italic">{c.cara1SubPosEx}</p>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 mt-3 text-center">
                    <p className="font-body text-xs text-white/60">{c.cara1StepsLabel}</p>
                    <p className="font-body text-sm text-white/90 mt-1">
                      <span className="text-white font-semibold">{c.cara1Step1}</span>
                      <span className="text-white/40 mx-2">→</span>
                      <span className="text-red-300 font-semibold">{c.cara1Step2}</span>
                      <span className="text-white/40 mx-2">→</span>
                      <span className="text-cyan-300 font-semibold">{c.cara1Step3}</span>
                    </p>
                  </div>
                </div>

                {/* Cara 2 */}
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
                  <p className="font-body text-sm font-bold text-purple-300 mb-3 flex items-center gap-2">
                    <Calculator className="w-4 h-4" /> {c.cara2Title}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-slate-900/60 rounded-lg p-3 border border-green-500/20">
                      <p className="font-body text-xs text-green-300 font-semibold mb-1">{c.cara2PosPos}</p>
                      <p className="font-body text-xs text-white/60 mb-2">a &gt; 0, b &gt; 0</p>
                      <div className="text-center"><InlineMath math="a - b = a + (-b)" /></div>
                      <p className="font-body text-xs text-white/50 mt-2 italic text-center">{c.cara2ExPosPos}</p>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 border border-cyan-500/20">
                      <p className="font-body text-xs text-cyan-300 font-semibold mb-1">{c.cara2PosNeg}</p>
                      <p className="font-body text-xs text-white/60 mb-2">a &gt; 0, b &gt; 0</p>
                      <div className="text-center"><InlineMath math="a - (-b) = a + b" /></div>
                      <p className="font-body text-xs text-white/50 mt-2 italic text-center">{c.cara2ExPosNeg}</p>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 border border-red-500/20">
                      <p className="font-body text-xs text-red-300 font-semibold mb-1">{c.cara2NegPos}</p>
                      <p className="font-body text-xs text-white/60 mb-2">a &gt; 0, b &gt; 0</p>
                      <div className="text-center"><InlineMath math="-a - b = -(a + b)" /></div>
                      <p className="font-body text-xs text-white/50 mt-2 italic text-center">{c.cara2ExNegPos}</p>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 border border-yellow-500/20">
                      <p className="font-body text-xs text-yellow-300 font-semibold mb-1">{c.cara2NegNeg}</p>
                      <p className="font-body text-xs text-white/60 mb-2">a &gt; 0, b &gt; 0</p>
                      <div className="text-center"><InlineMath math="-a - (-b) = -a + b" /></div>
                      <p className="font-body text-xs text-white/50 mt-2 italic text-center">{c.cara2ExNegNeg}</p>
                    </div>
                  </div>
                </div>

                {/* Rangkuman Sifat */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                  <p className="font-body text-sm font-bold text-blue-300 mb-3">{c.sumPropTitle}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 bg-slate-900/30 rounded-lg p-2">
                      <span className="text-green-400 text-sm font-bold">✓</span>
                      <p className="font-body text-xs text-white/80"><strong className="text-green-400">{c.sumClosed}</strong>{c.sumClosedDesc}</p>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-900/30 rounded-lg p-2">
                      <span className="text-red-400 text-sm font-bold">✗</span>
                      <p className="font-body text-xs text-white/80"><strong className="text-red-400">{c.sumNotComm}</strong><InlineMath math="a - b \neq b - a" /></p>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-900/30 rounded-lg p-2">
                      <span className="text-red-400 text-sm font-bold">✗</span>
                      <p className="font-body text-xs text-white/80"><strong className="text-red-400">{c.sumNotAssoc}</strong><InlineMath math="(a-b)-c \neq a-(b-c)" /></p>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-900/30 rounded-lg p-2">
                      <span className="text-green-400 text-sm font-bold">✓</span>
                      <p className="font-body text-xs text-white/80"><strong className="text-green-400">{c.sumZero}</strong><InlineMath math="a - 0 = a" /></p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Tips Box */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl p-5">
            <p className="font-body text-sm font-semibold text-cyan-300 mb-2 flex items-center gap-2">
              <Calculator className="w-4 h-4" /> {c.tipsTitle}
            </p>
            <p className="font-body text-sm text-white/70 leading-relaxed mb-3">{c.tipsBody}</p>
            <div className="bg-slate-800/50 rounded-lg p-3 text-center">
              <p className="font-body text-sm text-cyan-200">
                <strong>{c.tipsQuote}</strong>
              </p>
              <div className="mt-2">
                <InlineMath math="a - b \rightarrow a + (-b)" />
              </div>
            </div>
          </div>

          {/* Rangkuman Akhir */}
          <div className="mt-2 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 px-5 py-4 text-center">
              <p className="font-display text-lg font-bold text-white tracking-wide">{c.summaryTitle}</p>
              <p className="font-body text-xs text-white/80 mt-0.5">{c.summarySubtitle}</p>
            </div>
            <div className="bg-slate-900/90 backdrop-blur px-5 py-5 space-y-5">

              <div className="space-y-2">
                <p className="font-body text-xs font-bold text-orange-300 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-orange-500/30 border border-orange-500 flex items-center justify-center text-[10px]">1</span>
                  {c.sum1Title}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {c.sum1Rules.map(({ label, desc, color }) => (
                    <div key={label} className={`bg-gradient-to-r ${color} border rounded-xl px-4 py-3 flex gap-3 items-start`}>
                      <div className="mt-0.5 w-2 h-2 rounded-full bg-current shrink-0 opacity-70" />
                      <div>
                        <p className="font-mono text-xs font-bold">{label}</p>
                        <p className="font-body text-xs text-white/65 mt-0.5">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-body text-xs font-bold text-yellow-300 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-yellow-500/30 border border-yellow-500 flex items-center justify-center text-[10px]">2</span>
                  {c.sum2Title}
                </p>
                <div className="space-y-2">
                  {c.sum2Tips.map(({ icon, tip, detail, color }) => (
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

              <div className="bg-gradient-to-br from-orange-500/20 via-red-500/15 to-pink-500/20 border border-white/20 rounded-2xl p-5 text-center space-y-3">
                <div className="text-3xl">🏆</div>
                <p className="font-display text-base font-bold text-white">{c.conclusionFinal}</p>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {c.conclusionBody}<strong className="text-orange-300">{c.conclusionBold}</strong>{c.conclusionBody2}
                  <strong className="text-yellow-300">{c.conclusionFormula}</strong>{c.conclusionBody3}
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

          <button
            onClick={() => {
              playPopSound();
              navigate("/buku-animasi-matematika/bilangan-bulat");
            }}
            className="mt-4 bg-primary/20 hover:bg-primary/30 border border-primary/50 rounded-xl px-6 py-3 text-primary font-body text-sm transition-all duration-300 mx-auto"
          >
            {c.backBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PenguranganBilanganBulatPage;

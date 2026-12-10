"use client";

import { useState } from "react";

const scientificKeys = ["sin", "cos", "tan", "sinh", "cosh", "tanh", "asinh", "acosh", "atanh", "log", "ln", "√", "(", ")", "^", "π", "e", "ANS"];
const padKeys = ["C", "⌫", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "=", "+"];
const funcs: Record<string, (x: number) => number> = {
  sin: x => Math.sin(x * Math.PI / 180), cos: x => Math.cos(x * Math.PI / 180), tan: x => Math.tan(x * Math.PI / 180),
  sinh: x => Math.sinh(x), cosh: x => Math.cosh(x), tanh: x => Math.tanh(x), asinh: x => Math.asinh(x), acosh: x => Math.acosh(x), atanh: x => Math.atanh(x),
  log: x => Math.log10(x), ln: x => Math.log(x), "√": x => Math.sqrt(x),
};

function calculate(source: string, ans: number): number {
  const tokens = source.replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-").match(/(?:\d+\.?\d*|\.\d+)|(?:sin|cos|tan|sinh|cosh|tanh|asinh|acosh|atanh|log|ln|ANS|π|√|[e()+\-*/^])/g) ?? [];
  if (tokens.join("") !== source.replace(/\s/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-")) throw Error();
  let i = 0;
  const peek = () => tokens[i];
  const eat = () => tokens[i++];
  const atom = (): number => {
    const t = eat();
    if (t === "-") return -atom();
    if (t === "+") return atom();
    if (t === "(") { const n = sum(); if (eat() !== ")") throw Error(); return n; }
    if (t in funcs) return funcs[t](atom());
    if (t === "π") return Math.PI;
    if (t === "e") return Math.E;
    if (t === "ANS") return ans;
    const n = Number(t); if (!Number.isFinite(n)) throw Error(); return n;
  };
  const power = (): number => { let n = atom(); if (peek() === "^") { eat(); n **= power(); } return n; };
  const product = (): number => { let n = power(); while (peek() === "*" || peek() === "/") { const op = eat(); const b = power(); n = op === "*" ? n * b : n / b; } return n; };
  const sum = (): number => { let n = product(); while (peek() === "+" || peek() === "-") { const op = eat(); const b = product(); n = op === "+" ? n + b : n - b; } return n; };
  const result = sum(); if (i !== tokens.length || !Number.isFinite(result)) throw Error(); return result;
}

export default function ScientificCalculator() {
  const [expression, setExpression] = useState("");
  const [answer, setAnswer] = useState(0);
  const [error, setError] = useState("");
  const press = (key: string) => {
    setError("");
    if (key === "C") { setExpression(""); return; }
    if (key === "⌫") { setExpression(v => v.slice(0, -1)); return; }
    if (key === "=") {
      try { const result = calculate(expression, answer); setAnswer(result); setExpression(String(Number(result.toPrecision(10)))); }
      catch { setError("Check the expression"); }
      return;
    }
    setExpression(v => v + (key === "×" ? "×" : key === "÷" ? "÷" : key === "−" ? "−" : key));
  };
  return (
    <section className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/60 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/20 sm:p-8" aria-label="Scientific calculator">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-accent">Interactive project</p><h1 className="mt-2 text-2xl font-bold sm:text-3xl">Scientific Calculator</h1></div><span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300">DEG MODE</span></div>
      <div className="mb-5 flex min-h-28 flex-col justify-between overflow-hidden rounded-2xl bg-gray-950 p-5 text-right text-white sm:min-h-32 sm:p-6" aria-live="polite"><div className="flex justify-between text-xs font-medium uppercase tracking-wider text-gray-400"><span>Expression</span><span>ANS&nbsp; {Number(answer.toPrecision(8))}</span></div><div className="break-all text-3xl font-semibold tabular-nums sm:text-4xl">{error ? <span className="text-base text-rose-300">{error}</span> : expression || "0"}</div></div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,1.1fr)]">
        <div className="rounded-2xl bg-gray-50 p-3 dark:bg-gray-950/60 sm:p-4"><p className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Scientific functions</p><div className="grid grid-cols-3 gap-2">
          {scientificKeys.map((key, index) => <button type="button" key={`${key}-${index}`} onClick={() => press(key)} className="min-h-11 rounded-xl border border-blue-100 bg-white px-1 text-xs font-semibold text-blue-800 shadow-sm transition hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-gray-700 dark:bg-gray-900 dark:text-blue-200 dark:hover:bg-blue-950">{key}</button>)}
        </div></div>
        <div className="rounded-2xl bg-gray-50 p-3 dark:bg-gray-950/60 sm:p-4"><p className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Number pad</p><div className="grid grid-cols-4 gap-2">
          {padKeys.map((key, index) => <button type="button" key={`${key}-${index}`} onClick={() => press(key)} className={`min-h-12 rounded-xl border text-sm font-semibold shadow-sm transition hover:-translate-y-px hover:border-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${key === "=" ? "border-accent bg-accent text-white hover:bg-blue-700" : key === "C" ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300" : ["+", "−", "×", "÷", "⌫"].includes(key) ? "border-blue-100 bg-blue-50 text-blue-700 dark:border-gray-700 dark:bg-gray-800 dark:text-blue-300" : "border-gray-200 bg-white text-gray-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"}`}>{key}</button>)}
        </div>
        </div></div>
      <p className="mt-5 text-center text-xs text-gray-500 dark:text-gray-400">Trigonometric functions use degrees. Use parentheses to group expressions.</p>
    </section>
  );
}

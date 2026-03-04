import { useState } from 'react';
import {
  createStack,
  push,
  pop,
  evaluateRPN,
  infixToPostfix,
  factorialWithStack
} from '../algorithms/stack.js';
import Button from '../components/Button.jsx';

function StackPage() {
  const [stack, setStack] = useState(() => createStack());
  const [input, setInput] = useState('');
  const [popped, setPopped] = useState(null);
  const [rpnExpression, setRpnExpression] = useState('3 4 + 2 * 7 /');
  const [rpnResult, setRpnResult] = useState(null);
  const [infixInput, setInfixInput] = useState('3 + 4 * 2');
  const [postfixOutput, setPostfixOutput] = useState(null);
  const [factorialN, setFactorialN] = useState(5);
  const [factorialResult, setFactorialResult] = useState(null);

  const handlePush = () => {
    if (!input.trim()) return;
    setStack((prev) => push(prev, input.trim()));
    setInput('');
    setPopped(null);
  };

  const handlePop = () => {
    setStack((prev) => {
      const { next, popped: value } = pop(prev);
      setPopped(value);
      return next;
    });
  };

  const handleEvaluateRPN = () => {
    const result = evaluateRPN(rpnExpression);
    setRpnResult(result);
  };

  const handleInfixToPostfix = () => {
    try {
      const postfix = infixToPostfix(infixInput);
      setPostfixOutput(postfix);
    } catch {
      setPostfixOutput('Invalid expression');
    }
  };

  const handleFactorial = () => {
    const n = Math.min(7, Math.max(0, Math.floor(Number(factorialN) || 0)));
    const { result } = factorialWithStack(n);
    setFactorialResult(result);
  };

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Stack</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              LIFO (Last-In, First-Out) data structure with push and pop operations, plus a Reverse
              Polish Notation (RPN) calculator.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Push / Pop: O(1)</span>
            <span className="pill">Use-case: Call stack, RPN</span>
          </div>
        </div>
      </div>

      <section className="page-grid">
        <div className="space-y-4">
          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Push / Pop operations
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Value to push"
                className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <Button size="sm" onClick={handlePush}>
                Push
              </Button>
              <Button variant="outline" size="sm" onClick={handlePop}>
                Pop
              </Button>
              {popped !== null && (
                <span className="pill bg-emerald-500/10 text-emerald-500 dark:bg-emerald-400/15">
                  Popped: {String(popped)}
                </span>
              )}
            </div>
            <div className="mt-4 flex h-64 flex-col-reverse items-center justify-start gap-2 rounded-xl bg-slate-950/95 p-4 text-xs shadow-inner">
              {stack.length === 0 && (
                <p className="mt-auto text-[11px] text-slate-500">Stack is empty</p>
              )}
              {stack.map((value, index) => {
                const isTop = index === stack.length - 1;
                return (
                  <div
                    key={index}
                    className={`flex h-10 min-w-[120px] max-w-xs items-center justify-between rounded-xl border px-3 py-1 text-xs font-medium text-slate-100 shadow-md ${
                      isTop
                        ? 'border-emerald-400 bg-emerald-500/20'
                        : 'border-slate-700 bg-slate-800/80'
                    }`}
                  >
                    <span>{value}</span>
                    {isTop && (
                      <span className="rounded-full bg-emerald-500/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-50">
                        TOP
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="section-card space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="section-title text-sm">Reverse Polish Notation (RPN) evaluator</p>
              <span className="pill">Uses stack internally</span>
            </div>
            <div className="space-y-2 text-xs">
              <p className="text-slate-500 dark:text-slate-400">
                Enter an expression in postfix form. Example: <code>3 4 + 2 * 7 /</code> evaluates
                to \((3 + 4) × 2 ÷ 7\).
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={rpnExpression}
                  onChange={(e) => setRpnExpression(e.target.value)}
                  className="min-w-[180px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <Button size="sm" onClick={handleEvaluateRPN}>
                  Evaluate
                </Button>
                {rpnResult !== null && !Number.isNaN(rpnResult) && (
                  <span className="pill bg-primary/10 text-primary dark:bg-primary/20">
                    Result: {rpnResult}
                  </span>
                )}
                {Number.isNaN(rpnResult) && (
                  <span className="pill bg-rose-500/10 text-rose-400 dark:bg-rose-500/15">
                    Invalid expression
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="section-card space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="section-title text-sm">Polish Notation: Infix → Postfix</p>
              <span className="pill">Shunting-yard</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Convert infix (e.g. 3 + 4 * 2) to postfix (RPN) using a stack for operators.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={infixInput}
                onChange={(e) => setInfixInput(e.target.value)}
                placeholder="3 + 4 * 2"
                className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <Button size="sm" onClick={handleInfixToPostfix}>
                Convert
              </Button>
              {postfixOutput !== null && (
                <span className="pill bg-primary/10 text-primary dark:bg-primary/20">
                  Postfix: {postfixOutput}
                </span>
              )}
            </div>
          </div>

          <div className="section-card space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="section-title text-sm">Recursion &amp; Call Stack</p>
              <span className="pill">factorial(n)</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Recursion uses the call stack: each recursive call pushes a frame; base case returns and pops.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-2 text-xs">
                <span>n =</span>
                <input
                  type="number"
                  min="0"
                  max="7"
                  value={factorialN}
                  onChange={(e) => setFactorialN(e.target.value)}
                  className="w-16 rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900"
                />
              </label>
              <Button size="sm" onClick={handleFactorial}>
                Compute factorial
              </Button>
              {factorialResult !== null && (
                <span className="pill bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15">
                  {factorialN}! = {factorialResult}
                </span>
              )}
            </div>
            <pre className="rounded-lg bg-slate-900/95 p-2 text-[10px] text-slate-300">
              {'factorial(n): if n <= 1 return 1; return n * factorial(n-1)'}
            </pre>
          </div>

          <div className="section-card space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <p className="section-title text-sm">Concept recap</p>
            <ul className="mt-1 space-y-1.5">
              <li>• Stack is LIFO: the last pushed element is the first popped.</li>
              <li>
                • Function calls in most programming languages are managed using a call stack.
              </li>
              <li>
                • Polish Notation: Infix (3+4*2) → Postfix (3 4 2 * +) via operator stack.
              </li>
              <li>• Recursion relies on the call stack to remember pending work.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StackPage;

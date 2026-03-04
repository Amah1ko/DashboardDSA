import { useEffect, useState } from 'react';
import {
  linearSearchSteps,
  binarySearchSteps,
  linearSearchPseudocode,
  binarySearchPseudocode
} from '../algorithms/searching.js';
import ControlPanel from '../components/ControlPanel.jsx';
import Button from '../components/Button.jsx';

function SearchingPage() {
  const [array, setArray] = useState([3, 7, 12, 18, 21, 26, 33, 39]);
  const [target, setTarget] = useState(18);
  const [speed, setSpeed] = useState(500);

  const [linearIndex, setLinearIndex] = useState(-1);
  const [linearFoundIndex, setLinearFoundIndex] = useState(null);
  const [linearRunning, setLinearRunning] = useState(false);

  const [binaryStepIndex, setBinaryStepIndex] = useState(-1);
  const [binarySteps, setBinarySteps] = useState([]);
  const [binaryRunning, setBinaryRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (linearRunning) {
      const steps = linearSearchSteps(array, target);
      timer = setInterval(() => {
        setLinearIndex((prev) => {
          const next = prev + 1;
          if (next >= steps.length) {
            setLinearRunning(false);
            const foundStep = steps.find((s) => s.found);
            setLinearFoundIndex(foundStep ? foundStep.index : null);
            return prev;
          }
          if (steps[next].found) {
            setLinearFoundIndex(steps[next].index);
          }
          return next;
        });
      }, speed);
    }
    return () => clearInterval(timer);
  }, [linearRunning, array, target, speed]);

  useEffect(() => {
    let timer;
    if (binaryRunning && binarySteps.length) {
      timer = setInterval(() => {
        setBinaryStepIndex((prev) => {
          const next = prev + 1;
          if (next >= binarySteps.length) {
            setBinaryRunning(false);
            return prev;
          }
          return next;
        });
      }, speed);
    }
    return () => clearInterval(timer);
  }, [binaryRunning, binarySteps, speed]);

  const handleGenerateArray = () => {
    const base = Array.from({ length: 8 }, () => Math.floor(Math.random() * 40) + 1);
    const sorted = [...base].sort((a, b) => a - b);
    setArray(sorted);
    setLinearIndex(-1);
    setLinearFoundIndex(null);
    setBinarySteps([]);
    setBinaryStepIndex(-1);
  };

  const startLinear = () => {
    setLinearIndex(-1);
    setLinearFoundIndex(null);
    setLinearRunning(true);
  };

  const startBinary = () => {
    const steps = binarySearchSteps(array, target);
    setBinarySteps(steps);
    setBinaryStepIndex(-1);
    setBinaryRunning(true);
  };

  const currentBinaryStep = binaryStepIndex >= 0 ? binarySteps[binaryStepIndex] : null;

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Searching Algorithms</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Visual comparison between linear search and binary search over a sorted array.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Linear: O(n)</span>
            <span className="pill">Binary: O(log n)</span>
            <span className="pill">Space: O(1)</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-slate-500 dark:text-slate-400">Target</span>
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-20 rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
          <Button variant="outline" size="sm" onClick={handleGenerateArray}>
            Shuffle array
          </Button>
          <p className="text-slate-500 dark:text-slate-400">
            Array is always kept sorted so that binary search is valid.
          </p>
        </div>
      </div>

      <section className="page-grid">
        <div className="space-y-4">
          <ControlPanel
            title="Linear Search"
            description="Scan each element from left to right until the target is found."
            onGenerate={handleGenerateArray}
            onStart={startLinear}
            onPause={() => setLinearRunning(false)}
            isRunning={linearRunning}
            speed={speed}
            onSpeedChange={setSpeed}
          />
          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Array visualization
            </p>
            <div className="flex items-end gap-2">
              {array.map((value, index) => {
                const isActive = index === linearIndex;
                const isFound = index === linearFoundIndex;
                return (
                  <div
                    key={index}
                    className={`flex-1 rounded-lg border px-2 pb-1 pt-3 text-center text-xs font-medium transition-all ${
                      isFound
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm dark:border-emerald-400/80 dark:bg-emerald-500/10 dark:text-emerald-300'
                        : isActive
                        ? 'border-primary bg-primary/10 text-primary shadow-sm dark:border-primary/80 dark:bg-primary/20'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                    style={{ height: `${40 + value * 2}px` }}
                  >
                    <div className="text-[10px] opacity-70">i = {index}</div>
                    <div className="mt-0.5 text-xs">{value}</div>
                  </div>
                );
              })}
            </div>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Linear search examines each element sequentially. In the worst case, it inspects all
              n elements.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <ControlPanel
            title="Binary Search"
            description="Repeatedly divide the sorted array in half to find the target."
            onGenerate={handleGenerateArray}
            onStart={startBinary}
            onPause={() => setBinaryRunning(false)}
            isRunning={binaryRunning}
            speed={speed}
            onSpeedChange={setSpeed}
          />
          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Search window
            </p>
            <div className="flex items-end gap-2">
              {array.map((value, index) => {
                const inRange =
                  currentBinaryStep &&
                  index >= currentBinaryStep.low &&
                  index <= currentBinaryStep.high;
                const isMid = currentBinaryStep && index === currentBinaryStep.mid;
                const isFound = currentBinaryStep && isMid && currentBinaryStep.found;
                return (
                  <div
                    key={index}
                    className={`flex-1 rounded-lg border px-2 pb-1 pt-3 text-center text-xs font-medium transition-all ${
                      isFound
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm dark:border-emerald-400/80 dark:bg-emerald-500/10 dark:text-emerald-300'
                        : isMid
                        ? 'border-primary bg-primary/15 text-primary shadow-sm dark:border-primary/80 dark:bg-primary/25'
                        : inRange
                        ? 'border-sky-400/70 bg-sky-50 text-sky-700 dark:border-sky-500/70 dark:bg-sky-500/10 dark:text-sky-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                    style={{ height: `${40 + value * 2}px` }}
                  >
                    <div className="text-[10px] opacity-70">i = {index}</div>
                    <div className="mt-0.5 text-xs">{value}</div>
                  </div>
                );
              })}
            </div>
            {currentBinaryStep && (
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Comparing mid index {currentBinaryStep.mid} (value {currentBinaryStep.value}) with
                target {target}. Search window is [{currentBinaryStep.low},{' '}
                {currentBinaryStep.high}].
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="section-card space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="section-title text-sm">Linear Search Pseudocode</p>
            <span className="pill">Time: O(n) • Space: O(1)</span>
          </div>
          <pre className="rounded-xl bg-slate-900/95 p-3 text-[11px] leading-relaxed text-slate-100 shadow-inner dark:bg-slate-950">
            {linearSearchPseudocode.map((line, i) => (
              <div
                key={i}
                className={`rounded px-1 ${
                  linearIndex + 1 === i ? 'bg-primary/40 text-white' : 'text-slate-300'
                }`}
              >
                {line}
              </div>
            ))}
          </pre>
        </div>
        <div className="section-card space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="section-title text-sm">Binary Search Pseudocode</p>
            <span className="pill">Time: O(log n) • Space: O(1)</span>
          </div>
          <pre className="rounded-xl bg-slate-900/95 p-3 text-[11px] leading-relaxed text-slate-100 shadow-inner dark:bg-slate-950">
            {binarySearchPseudocode.map((line, i) => (
              <div
                key={i}
                className={`rounded px-1 ${
                  currentBinaryStep && i === 3 ? 'bg-primary/40 text-white' : 'text-slate-300'
                }`}
              >
                {line}
              </div>
            ))}
          </pre>
        </div>
      </section>
    </div>
  );
}

export default SearchingPage;

import { useEffect, useState } from 'react';
import {
  bubbleSortSteps,
  selectionSortSteps,
  insertionSortSteps,
  mergeSortSteps,
  countingSortSteps,
  radixSortSteps,
  bubbleSortPseudocode,
  selectionSortPseudocode,
  insertionSortPseudocode,
  mergeSortPseudocode,
  countingSortPseudocode,
  radixSortPseudocode
} from '../algorithms/sorting.js';
import ControlPanel from '../components/ControlPanel.jsx';

const SORTS = {
  bubble: {
    label: 'Bubble Sort',
    steps: bubbleSortSteps,
    pseudocode: bubbleSortPseudocode,
    complexity: 'Time: O(n²) • Space: O(1)'
  },
  selection: {
    label: 'Selection Sort',
    steps: selectionSortSteps,
    pseudocode: selectionSortPseudocode,
    complexity: 'Time: O(n²) • Space: O(1)'
  },
  insertion: {
    label: 'Insertion Sort',
    steps: insertionSortSteps,
    pseudocode: insertionSortPseudocode,
    complexity: 'Time: O(n²) • Best: O(n)'
  },
  merge: {
    label: 'Merge Sort',
    steps: mergeSortSteps,
    pseudocode: mergeSortPseudocode,
    complexity: 'Time: O(n log n) • Space: O(n)'
  },
  counting: {
    label: 'Counting Sort',
    steps: countingSortSteps,
    pseudocode: countingSortPseudocode,
    complexity: 'Time: O(n+k) • Space: O(k)'
  },
  radix: {
    label: 'Radix Sort',
    steps: radixSortSteps,
    pseudocode: radixSortPseudocode,
    complexity: 'Time: O(d·n) • Space: O(n+k)'
  }
};

function SortingPage() {
  const [data, setData] = useState(() =>
    Array.from({ length: 12 }, () => Math.floor(Math.random() * 90) + 10)
  );
  const [activeSort, setActiveSort] = useState('bubble');
  const [speed, setSpeed] = useState(300);
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(-1);
  const [currentArray, setCurrentArray] = useState(data);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running && steps.length) {
      timer = setInterval(() => {
        setStepIndex((prev) => {
          const next = prev + 1;
          if (next >= steps.length) {
            setRunning(false);
            return prev;
          }
          setCurrentArray(steps[next].array);
          return next;
        });
      }, speed);
    }
    return () => clearInterval(timer);
  }, [running, steps, speed]);

  const regenerate = () => {
    const arr = Array.from({ length: 12 }, () => Math.floor(Math.random() * 90) + 10); // 10-99 for counting/radix
    setData(arr);
    setCurrentArray(arr);
    setSteps([]);
    setStepIndex(-1);
  };

  const startSort = () => {
    const sort = SORTS[activeSort];
    const s = sort.steps(data);
    setSteps(s);
    setStepIndex(-1);
    setCurrentArray(data);
    setRunning(true);
  };

  const currentStep = stepIndex >= 0 ? steps[stepIndex] : null;

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Sorting Algorithms</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Observe how different comparison-based sorting algorithms transform an unsorted array
              into an ordered one.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Bubble</span>
            <span className="pill">Selection</span>
            <span className="pill">Insertion</span>
            <span className="pill">Merge</span>
            <span className="pill">Counting</span>
            <span className="pill">Radix</span>
          </div>
        </div>
      </div>

      <section className="page-grid">
        <div className="space-y-4">
          <ControlPanel
            title={SORTS[activeSort].label}
            description="Animated bar chart showing the array after each significant operation."
            onGenerate={regenerate}
            onStart={startSort}
            onPause={() => setRunning(false)}
            isRunning={running}
            speed={speed}
            onSpeedChange={setSpeed}
            extraControls={
              <div className="flex gap-1 text-[11px]">
                {Object.entries(SORTS).map(([key, config]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setActiveSort(key);
                      setRunning(false);
                      setSteps([]);
                      setStepIndex(-1);
                      setCurrentArray(data);
                    }}
                    className={`rounded-full px-3 py-1 font-medium transition ${
                      activeSort === key
                        ? 'bg-slate-900 text-slate-50 shadow-sm dark:bg-slate-50 dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {config.label}
                  </button>
                ))}
              </div>
            }
          />

          <div className="section-card space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Animated bars
            </p>
            <div className="flex h-56 items-end gap-1.5 overflow-hidden rounded-xl bg-slate-950/95 p-3 shadow-inner">
              {currentArray.map((v, index) => {
                const isActive =
                  currentStep &&
                  (currentStep.indices || []).some((i) => i === index) &&
                  ['compare', 'swap', 'shift', 'insert', 'merge'].includes(currentStep.type);
                const color =
                  currentStep && currentStep.type === 'swap' && isActive
                    ? 'bg-rose-400'
                    : currentStep && (currentStep.type === 'insert' || currentStep.type === 'merge') && isActive
                    ? 'bg-emerald-400'
                    : currentStep && currentStep.type === 'shift' && isActive
                    ? 'bg-amber-300'
                    : isActive
                    ? 'bg-sky-400'
                    : 'bg-slate-700';
                return (
                  <div key={index} className="flex-1">
                    <div
                      className={`${color} mx-auto w-full max-w-[18px] rounded-t-full transition-all duration-200`}
                      style={{ height: `${20 + v * 2}px` }}
                    />
                    <div className="mt-1 text-center text-[10px] text-slate-400">{v}</div>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Bars represent array elements; height corresponds to value. Colors highlight
              comparisons, swaps, shifts, and insertions.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="section-card space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="section-title text-sm">{SORTS[activeSort].label} pseudocode</p>
              <span className="pill">{SORTS[activeSort].complexity}</span>
            </div>
            <pre className="rounded-xl bg-slate-900/95 p-3 text-[11px] leading-relaxed text-slate-100 shadow-inner dark:bg-slate-950">
              {SORTS[activeSort].pseudocode.map((line, i) => (
                <div key={i} className="rounded px-1 text-slate-300">
                  {line}
                </div>
              ))}
            </pre>
          </div>

          <div className="section-card space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <p className="section-title text-sm">Time &amp; space complexity summary</p>
            <ul className="mt-1 space-y-1.5">
              <li>
                <span className="font-semibold text-slate-700 dark:text-slate-100">
                  Bubble sort:
                </span>{' '}
                repeatedly swaps adjacent out-of-order elements. Best case O(n) when already
                sorted.
              </li>
              <li>
                <span className="font-semibold text-slate-700 dark:text-slate-100">
                  Selection sort:
                </span>{' '}
                always scans the remaining unsorted part to select the minimum — O(n²) even if the
                array is nearly sorted.
              </li>
              <li>
                <span className="font-semibold text-slate-700 dark:text-slate-100">
                  Insertion sort:
                </span>{' '}
                efficient for small or nearly sorted arrays; inserts each element into the already
                sorted prefix.
              </li>
              <li>
                <span className="font-semibold text-slate-700 dark:text-slate-100">
                  Merge sort:
                </span>{' '}
                divide-and-conquer, O(n log n) guaranteed. Uses extra space for merging.
              </li>
              <li>
                <span className="font-semibold text-slate-700 dark:text-slate-100">
                  Counting sort:
                </span>{' '}
                O(n+k) when range k is small. Non-comparison based, stable.
              </li>
              <li>
                <span className="font-semibold text-slate-700 dark:text-slate-100">
                  Radix sort:
                </span>{' '}
                sorts by digits (LSD). O(d·n) for d digits. Non-comparison based.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SortingPage;

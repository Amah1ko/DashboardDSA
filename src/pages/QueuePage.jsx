import { useState } from 'react';
import { createQueue, enqueue, dequeue } from '../algorithms/queue.js';
import Button from '../components/Button.jsx';

function QueuePage() {
  const [queue, setQueue] = useState(() => createQueue(8));
  const [value, setValue] = useState('');
  const [lastDequeued, setLastDequeued] = useState(null);
  const [message, setMessage] = useState(null);

  const handleEnqueue = () => {
    if (!value.trim()) return;
    const { queue: nextQueue, error } = enqueue(queue, value.trim());
    setQueue(nextQueue);
    setValue('');
    setMessage(error);
  };

  const handleDequeue = () => {
    const { queue: nextQueue, value: v, error } = dequeue(queue);
    setQueue(nextQueue);
    setLastDequeued(v);
    setMessage(error);
  };

  const { data, front, rear, size } = queue;

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Queue &amp; Circular Queue</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              FIFO (First-In, First-Out) structure with a fixed-size circular queue simulation.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Enqueue / Dequeue: O(1)</span>
            <span className="pill">Circular buffer</span>
          </div>
        </div>
      </div>

      <section className="page-grid">
        <div className="space-y-4">
          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Enqueue / Dequeue
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Value to enqueue"
                className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <Button size="sm" onClick={handleEnqueue}>
                Enqueue
              </Button>
              <Button variant="outline" size="sm" onClick={handleDequeue}>
                Dequeue
              </Button>
              {lastDequeued !== null && (
                <span className="pill bg-emerald-500/10 text-emerald-500 dark:bg-emerald-400/15">
                  Dequeued: {String(lastDequeued)}
                </span>
              )}
            </div>
            {message && (
              <p className="mt-1 text-[11px] text-rose-400 dark:text-rose-300">{message}</p>
            )}
          </div>

          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Concept
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              In a circular queue, the last position is connected back to the first position to
              make a circle. This allows efficient use of a fixed-size buffer without shifting
              elements.
            </p>
          </div>
        </div>

        <div className="section-card space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Circular queue simulation
          </p>
          <div className="grid grid-cols-4 gap-3 text-xs md:grid-cols-8">
            {data.map((item, index) => {
              const isFront = index === front && front !== -1;
              const isRear = index === rear && rear !== -1;
              return (
                <div
                  key={index}
                  className={`flex h-16 flex-col items-center justify-center gap-1 rounded-xl border text-[11px] transition ${
                    item !== null
                      ? 'border-primary/70 bg-primary/10 text-primary dark:border-primary/80 dark:bg-primary/20'
                      : 'border-dashed border-slate-300 text-slate-400 dark:border-slate-600 dark:text-slate-500'
                  }`}
                >
                  <span className="font-medium">{item ?? '-'}</span>
                  <div className="flex gap-1 text-[10px] uppercase tracking-[0.16em]">
                    {isFront && (
                      <span className="rounded-full bg-emerald-500/80 px-1.5 py-0.5 text-[9px] text-emerald-50">
                        FRONT
                      </span>
                    )}
                    {isRear && (
                      <span className="rounded-full bg-sky-500/80 px-1.5 py-0.5 text-[9px] text-sky-50">
                        REAR
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-400">index {index}</span>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Capacity: {size}. When <code>rear</code> reaches the end and there is free space at the
            beginning, it wraps around using \((rear + 1) mod size\).
          </p>
        </div>
      </section>
    </div>
  );
}

export default QueuePage;

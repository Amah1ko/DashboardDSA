import { useState } from 'react';
import {
  createHashTable,
  insertWithChaining,
  createClosedHashTable,
  insertLinearProbing,
  simpleHash,
  hashingPseudocode
} from '../algorithms/hashing.js';
import Button from '../components/Button.jsx';

const OPEN = 'open';
const CLOSED = 'closed';

function HashingPage() {
  const [method, setMethod] = useState(OPEN);

  // Open hashing (chaining)
  const [table, setTable] = useState(() => createHashTable(7));
  const [key, setKey] = useState('apple');
  const [value, setValue] = useState('🍎');
  const [lastIndex, setLastIndex] = useState(null);

  // Closed hashing (linear probing)
  const [closedTable, setClosedTable] = useState(() => createClosedHashTable(11));
  const [cKey, setCKey] = useState('apple');
  const [cValue, setCValue] = useState('🍎');
  const [cLastIndex, setCLastIndex] = useState(null);
  const [cError, setCError] = useState(null);

  const handleInsert = () => {
    const { table: nextTable, index } = insertWithChaining(table, key || 'key', value || 'value');
    setTable(nextTable);
    setLastIndex(index);
  };

  const handleReset = () => {
    setTable(createHashTable(7));
    setLastIndex(null);
  };

  const handleClosedInsert = () => {
    setCError(null);
    const { table: nextTable, index, error } = insertLinearProbing(
      closedTable,
      cKey || 'key',
      cValue || 'value'
    );
    setClosedTable(nextTable);
    setCLastIndex(index);
    setCError(error);
  };

  const handleClosedReset = () => {
    setClosedTable(createClosedHashTable(11));
    setCLastIndex(null);
    setCError(null);
  };

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Hash Functions</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Open Hashing (chaining) and Closed Hashing (linear probing) for collision resolution.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Open: Chaining</span>
            <span className="pill">Closed: Linear probing</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setMethod(OPEN)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              method === OPEN
                ? 'bg-slate-900 text-slate-50 dark:bg-slate-50 dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Open Hashing (Chaining)
          </button>
          <button
            onClick={() => setMethod(CLOSED)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              method === CLOSED
                ? 'bg-slate-900 text-slate-50 dark:bg-slate-50 dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Closed Hashing (Linear Probing)
          </button>
        </div>
      </div>

      {method === OPEN && (
        <section className="page-grid">
          <div className="space-y-4">
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Insert key-value pairs
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="Key"
                    className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Value"
                    className="min-w-[120px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm" onClick={handleInsert}>
                    Insert
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    Reset table
                  </Button>
                  {key && (
                    <span className="pill">
                      hash(&quot;{key}&quot;) = {simpleHash(key, table.length)}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="section-card space-y-3 text-xs text-slate-500 dark:text-slate-400">
              <p className="section-title text-sm">Open hashing (chaining)</p>
              <p>
                Collisions are stored in a chain (linked list) at the same index. Multiple keys can
                share a bucket.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Hash table — Chaining
              </p>
              <div className="space-y-2 text-xs">
                {table.map((chain, index) => {
                  const isHighlighted = index === lastIndex;
                  return (
                    <div
                      key={index}
                      className={`flex items-center gap-3 rounded-xl border px-3 py-2 transition ${
                        isHighlighted
                          ? 'border-primary bg-primary/5 dark:border-primary/80 dark:bg-primary/15'
                          : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900'
                      }`}
                    >
                      <div className="flex w-14 flex-col items-center rounded-lg bg-slate-900 px-2 py-1 text-[10px] text-slate-100">
                        <span>idx</span>
                        <span className="font-semibold">{index}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {chain.length === 0 && (
                          <span className="text-[11px] text-slate-400">empty</span>
                        )}
                        {chain.map((entry, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            <span className="font-semibold">{entry.key}</span>
                            <span className="text-slate-400">→</span>
                            <span>{entry.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {method === CLOSED && (
        <section className="page-grid">
          <div className="space-y-4">
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Insert key-value pairs
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={cKey}
                    onChange={(e) => setCKey(e.target.value)}
                    placeholder="Key"
                    className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    value={cValue}
                    onChange={(e) => setCValue(e.target.value)}
                    placeholder="Value"
                    className="min-w-[120px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm" onClick={handleClosedInsert}>
                    Insert
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleClosedReset}>
                    Reset table
                  </Button>
                  {cKey && (
                    <span className="pill">
                      hash(&quot;{cKey}&quot;) = {simpleHash(cKey, closedTable.length)}
                    </span>
                  )}
                  {cError && (
                    <span className="pill bg-rose-500/10 text-rose-600 dark:text-rose-400">
                      {cError}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="section-card space-y-3 text-xs text-slate-500 dark:text-slate-400">
              <p className="section-title text-sm">Closed hashing (linear probing)</p>
              <p>
                On collision, probe the next slot: (index + 1) mod size. Each slot holds at most one
                entry. Table can fill up.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Hash table — Linear probing
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                {closedTable.map((cell, index) => {
                  const isHighlighted = index === cLastIndex;
                  const filled = cell.key !== null;
                  return (
                    <div
                      key={index}
                      className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2 text-[10px] transition ${
                        isHighlighted
                          ? 'border-primary bg-primary/10 dark:border-primary/80 dark:bg-primary/20'
                          : filled
                          ? 'border-emerald-500/60 bg-emerald-500/5 dark:border-emerald-400/60'
                          : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900'
                      }`}
                    >
                      <span className="text-slate-400">[{index}]</span>
                      {filled ? (
                        <>
                          <span className="font-semibold text-slate-800 dark:text-slate-100">
                            {cell.key}
                          </span>
                          <span className="text-slate-500">→ {cell.value}</span>
                        </>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="section-card space-y-3">
        <p className="section-title text-sm">Hashing pseudocode</p>
        <pre className="rounded-xl bg-slate-900/95 p-3 text-[11px] leading-relaxed text-slate-100 shadow-inner dark:bg-slate-950">
          {hashingPseudocode.map((line, i) => (
            <div key={i} className="rounded px-1 text-slate-300">
              {line}
            </div>
          ))}
          <div className="mt-2 border-t border-slate-700 pt-2 text-slate-500">
            {'// Closed hashing (linear probing):'}
          </div>
          <div className="rounded px-1 text-slate-300">
            {'insert(key): i = hash(key); while table[i] full: i = (i+1) mod size'}
          </div>
        </pre>
      </div>
    </div>
  );
}

export default HashingPage;

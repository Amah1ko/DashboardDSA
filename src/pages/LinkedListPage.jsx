import { useState } from 'react';
import {
  insertAtBeginning,
  deleteNode,
  toArray,
  searchNode,
  dInsertAtBeginning,
  dInsertAtEnd,
  dDeleteNode,
  dToArray,
  insertAtBeginningCircular,
  insertAtEndCircular,
  deleteCircular,
  circularToArray
} from '../algorithms/linkedList.js';
import Button from '../components/Button.jsx';

const LIST_TYPES = {
  singly: 'Singly Linked List',
  doubly: 'Doubly Linked List',
  circular: 'Circular Linked List'
};

function LinkedListPage() {
  const [activeTab, setActiveTab] = useState('singly');

  // Singly
  const [head, setHead] = useState(null);
  const [insertValue, setInsertValue] = useState('');
  const [deleteValue, setDeleteValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  // Doubly
  const [dHead, setDHead] = useState(null);
  const [dInsertValue, setDInsertValue] = useState('');
  const [dDeleteValue, setDDeleteValue] = useState('');
  const [dInsertAt, setDInsertAt] = useState('beginning'); // 'beginning' | 'end'

  // Circular
  const [cHead, setCHead] = useState(null);
  const [cInsertValue, setCInsertValue] = useState('');
  const [cDeleteValue, setCDeleteValue] = useState('');
  const [cInsertAt, setCInsertAt] = useState('beginning'); // 'beginning' | 'end'

  const values = toArray(head);
  const dValues = dToArray(dHead);
  const cValues = circularToArray(cHead);

  const handleSearch = () => {
    if (!searchValue.trim()) return;
    const idx = searchNode(head, searchValue.trim());
    setSearchResult(idx >= 0 ? `Found at index ${idx}` : 'Not found');
  };

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Linked Lists</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Singly, Doubly, and Circular linked lists with insertion, deletion, and searching.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Insert • Delete • Search</span>
            <span className="pill">O(1) at head</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {Object.entries(LIST_TYPES).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                activeTab === key
                  ? 'bg-slate-900 text-slate-50 dark:bg-slate-50 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'singly' && (
        <section className="page-grid">
          <div className="space-y-4">
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Singly Linked List — Insertion &amp; Deletion
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={insertValue}
                    onChange={(e) => setInsertValue(e.target.value)}
                    placeholder="Insert at beginning"
                    className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <Button size="sm" onClick={() => insertValue.trim() && (setHead((p) => insertAtBeginning(p, insertValue.trim())), setInsertValue(''))}>
                    Insert
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={deleteValue}
                    onChange={(e) => setDeleteValue(e.target.value)}
                    placeholder="Value to delete"
                    className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <Button variant="outline" size="sm" onClick={() => deleteValue.trim() && setHead((p) => deleteNode(p, deleteValue.trim()))}>
                    Delete
                  </Button>
                </div>
              </div>
            </div>
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Searching
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => (setSearchValue(e.target.value), setSearchResult(null))}
                  placeholder="Value to search"
                  className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <Button size="sm" onClick={handleSearch}>
                  Search
                </Button>
                {searchResult !== null && (
                  <span className={`pill ${searchResult.includes('Found') ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100'}`}>
                    {searchResult}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="section-card space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Visual node connections
            </p>
            <div className="flex min-h-[180px] flex-wrap items-center gap-3 rounded-xl bg-slate-950/95 px-4 py-4 text-xs shadow-inner">
              {values.length === 0 && <p className="text-[11px] text-slate-500">List is empty.</p>}
              {values.map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="flex h-16 min-w-[80px] flex-col justify-between rounded-xl border border-sky-400/80 bg-slate-900/80 px-2 py-1.5 text-[11px] text-slate-100">
                    <span className="font-semibold">{v}</span>
                    {i === 0 && <span className="text-[9px] text-sky-400">HEAD</span>}
                    <span className="text-[9px] text-slate-500">next</span>
                  </div>
                  {i < values.length - 1 && (
                    <>
                      <div className="h-[2px] w-5 bg-sky-500" />
                      <div className="h-3 w-3 rotate-45 border-b-2 border-r-2 border-sky-500" />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'doubly' && (
        <section className="page-grid">
          <div className="space-y-4">
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Doubly Linked List — Insertion &amp; Deletion
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={dInsertAt}
                    onChange={(e) => setDInsertAt(e.target.value)}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="beginning">Insert at beginning</option>
                    <option value="end">Insert at end</option>
                  </select>
                  <input
                    type="text"
                    value={dInsertValue}
                    onChange={(e) => setDInsertValue(e.target.value)}
                    placeholder="Value"
                    className="min-w-[100px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <Button
                    size="sm"
                    onClick={() =>
                      dInsertValue.trim() &&
                      (dInsertAt === 'beginning'
                        ? setDHead((p) => dInsertAtBeginning(p, dInsertValue.trim()))
                        : setDHead((p) => dInsertAtEnd(p, dInsertValue.trim())),
                      setDInsertValue(''))
                    }
                  >
                    Insert
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={dDeleteValue}
                    onChange={(e) => setDDeleteValue(e.target.value)}
                    placeholder="Value to delete"
                    className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <Button variant="outline" size="sm" onClick={() => dDeleteValue.trim() && setDHead((p) => dDeleteNode(p, dDeleteValue.trim()))}>
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="section-card space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Doubly linked nodes (prev ⇄ next)
            </p>
            <div className="flex min-h-[180px] flex-wrap items-center gap-2 rounded-xl bg-slate-950/95 px-4 py-4 text-xs shadow-inner">
              {dValues.length === 0 && <p className="text-[11px] text-slate-500">List is empty.</p>}
              {dValues.map((v, i) => (
                <div key={i} className="flex items-center gap-1">
                  {i > 0 && <div className="h-[2px] w-4 bg-amber-500" />}
                  <div className="flex h-14 min-w-[70px] flex-col items-center justify-between rounded-lg border border-amber-400/80 bg-slate-900/80 px-2 py-1 text-[10px] text-slate-100">
                    <span className="text-[8px] text-amber-400">prev</span>
                    <span className="font-semibold">{v}</span>
                    <span className="text-[8px] text-amber-400">next</span>
                  </div>
                  {i < dValues.length - 1 && <div className="h-[2px] w-4 bg-amber-500" />}
                  {i === dValues.length - 1 && i > 0 && <span className="text-[9px] text-slate-500">↺</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'circular' && (
        <section className="page-grid">
          <div className="space-y-4">
            <div className="section-card space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Circular Linked List — Insertion &amp; Deletion
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={cInsertAt}
                    onChange={(e) => setCInsertAt(e.target.value)}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="beginning">Insert at beginning</option>
                    <option value="end">Insert at end</option>
                  </select>
                  <input
                    type="text"
                    value={cInsertValue}
                    onChange={(e) => setCInsertValue(e.target.value)}
                    placeholder="Value"
                    className="min-w-[100px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <Button
                    size="sm"
                    onClick={() =>
                      cInsertValue.trim() &&
                      (cInsertAt === 'beginning'
                        ? setCHead((p) => insertAtBeginningCircular(p, cInsertValue.trim()))
                        : setCHead((p) => insertAtEndCircular(p, cInsertValue.trim())),
                      setCInsertValue(''))
                    }
                  >
                    Insert
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={cDeleteValue}
                    onChange={(e) => setCDeleteValue(e.target.value)}
                    placeholder="Value to delete"
                    className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <Button variant="outline" size="sm" onClick={() => cDeleteValue.trim() && setCHead((p) => deleteCircular(p, cDeleteValue.trim()))}>
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="section-card space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Circular: last node → HEAD
            </p>
            <div className="flex min-h-[180px] flex-wrap items-center gap-2 rounded-xl bg-slate-950/95 px-4 py-4 text-xs shadow-inner">
              {cValues.length === 0 && <p className="text-[11px] text-slate-500">List is empty.</p>}
              {cValues.map((v, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div className="flex h-14 min-w-[70px] flex-col items-center justify-between rounded-lg border border-emerald-400/80 bg-slate-900/80 px-2 py-1 text-[10px] text-slate-100">
                    <span className="font-semibold">{v}</span>
                    {i === 0 && <span className="text-[8px] text-emerald-400">HEAD</span>}
                  </div>
                  {i < cValues.length - 1 ? (
                    <div className="flex items-center gap-0.5">
                      <div className="h-[2px] w-4 bg-emerald-500" />
                      <div className="h-2 w-2 rotate-45 border-r-2 border-b-2 border-emerald-500" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-0.5 text-emerald-500">
                      <div className="h-[2px] w-4" />
                      <span className="text-sm">↺</span>
                      <span className="text-[9px]">→ HEAD</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="section-card space-y-2 text-xs text-slate-500 dark:text-slate-400">
        <p className="section-title text-sm">Complexity summary</p>
        <ul className="mt-1 space-y-1.5">
          <li><strong>Singly:</strong> Insert at head O(1), Delete/Search O(n).</li>
          <li><strong>Doubly:</strong> Insert at head or tail O(1), Delete by value O(n). Bidirectional traversal.</li>
          <li><strong>Circular:</strong> Last node points to head. Useful for round-robin, queues.</li>
        </ul>
      </div>
    </div>
  );
}

export default LinkedListPage;

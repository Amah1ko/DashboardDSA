function HomePage() {
  const topics = [
    {
      title: 'Searching',
      description: 'Compare linear and binary search side by side.',
      metrics: ['O(n)', 'O(log n)'],
      accent: 'from-sky-400 to-blue-500'
    },
    {
      title: 'Sorting',
      description: 'Bubble, Selection, Insertion, Merge, Counting, Radix sort.',
      metrics: ['O(n²)', 'O(n log n)', 'O(n+k)'],
      accent: 'from-violet-500 to-fuchsia-500'
    },
    {
      title: 'Stack & Queue',
      description: 'Push/Pop, Polish notation, RPN evaluation, recursion, circular queue.',
      metrics: ['RPN', 'Infix→Postfix', 'Recursion'],
      accent: 'from-emerald-400 to-teal-500'
    },
    {
      title: 'Linked List & Hashing',
      description: 'Singly, Doubly, Circular lists. Open (chaining) and Closed (linear probing) hashing.',
      metrics: ['Search', 'Doubly', 'Circular', 'Chaining', 'Probing'],
      accent: 'from-amber-400 to-orange-500'
    }
  ];

  return (
    <>
      <section className="page-grid">
        <div className="section-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="section-title">Welcome to the DSA Dashboard</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Interactive visualizations designed for explaining core data structures and
                algorithms in a classroom or presentation setting.
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="pill">Live animations</span>
              <span className="pill">Time &amp; space complexity</span>
            </div>
          </div>
          <div className="mt-2 grid gap-3 text-xs text-slate-500 dark:text-slate-400 md:grid-cols-2">
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">
                How to use this dashboard
              </p>
              <ul className="space-y-1.5">
                <li>• Use the sidebar to navigate between DSA topics.</li>
                <li>• Adjust speed sliders to control animation pace.</li>
                <li>• Highlight pseudocode lines while explaining steps.</li>
              </ul>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">
                Presentation-friendly design
              </p>
              <ul className="space-y-1.5">
                <li>• Dark/light mode for different projectors.</li>
                <li>• Clean spacing and readable typography.</li>
                <li>• Consistent visual language across topics.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="section-card space-y-4">
          <p className="section-title">Complexity cheat sheet</p>
          <div className="mt-2 grid gap-3 text-xs text-slate-500 dark:text-slate-400 sm:grid-cols-2">
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">Searching</p>
              <p>Linear search: O(n) time, O(1) space.</p>
              <p>Binary search: O(log n) time, O(1) space (on sorted array).</p>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">Sorting</p>
              <p>Bubble, Selection, Insertion: O(n²). Merge: O(n log n). Counting, Radix: O(n+k).</p>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">Stack &amp; Queue</p>
              <p>Stack: Push/Pop, Polish notation (Infix→Postfix), RPN evaluation, recursion.</p>
              <p>Queue: Enqueue/Dequeue, circular queue. O(1) operations.</p>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">
                Linked List &amp; Hashing
              </p>
              <p>Linked lists: Singly (insert, delete, search), Doubly, Circular.</p>
              <p>Hashing: Open (chaining) and Closed (linear probing) collision resolution.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic) => (
          <article key={topic.title} className="section-card space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {topic.description}
                </p>
              </div>
              <div
                className={`h-10 w-10 rounded-xl bg-gradient-to-br ${topic.accent} shadow-md shadow-slate-900/20`}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topic.metrics.map((metric) => (
                <span key={metric} className="pill">
                  {metric}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export default HomePage;

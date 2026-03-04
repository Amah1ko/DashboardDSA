export function simpleHash(key, buckets = 7) {
  let hash = 0;
  const str = String(key);
  for (let i = 0; i < str.length; i++) {
    hash = (hash + str.charCodeAt(i)) % buckets;
  }
  return hash;
}

export function insertWithChaining(table, key, value) {
  const buckets = table.length;
  const index = simpleHash(key, buckets);
  const chain = [...table[index]];
  chain.push({ key, value });
  const next = table.map((c, i) => (i === index ? chain : c));
  return { table: next, index };
}

export function createHashTable(buckets = 7) {
  return new Array(buckets).fill(null).map(() => []);
}

export const hashingPseudocode = [
  'function hash(key):',
  '  h = 0',
  '  for each character c in key:',
  '    h = (h + code(c)) mod buckets',
  '  return h',
  '',
  'function insert(key, value):',
  '  index = hash(key)',
  '  table[index].append((key, value))  // chaining'
];

// Closed Hashing (Linear Probing)
export function createClosedHashTable(size = 11) {
  return new Array(size).fill(null).map(() => ({ key: null, value: null }));
}

export function insertLinearProbing(table, key, value) {
  const size = table.length;
  let index = simpleHash(key, size);
  let probes = 0;
  while (probes < size) {
    const cell = table[index];
    if (cell.key === null || cell.key === key) {
      const next = table.map((c, i) =>
        i === index ? { key, value } : { ...c }
      );
      return { table: next, index, probes };
    }
    index = (index + 1) % size;
    probes++;
  }
  return { table, index: -1, probes, error: 'Table full' };
}


function clone(arr) {
  return arr.map((x) => x);
}

export function bubbleSortSteps(input) {
  const arr = clone(input);
  const steps = [];
  const n = arr.length;
  let swapped;
  for (let i = 0; i < n - 1; i++) {
    swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ type: 'compare', indices: [j, j + 1], array: clone(arr) });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        steps.push({ type: 'swap', indices: [j, j + 1], array: clone(arr) });
      }
    }
    if (!swapped) break;
  }
  return steps;
}

export function selectionSortSteps(input) {
  const arr = clone(input);
  const steps = [];
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({ type: 'compare', indices: [minIdx, j], array: clone(arr) });
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({ type: 'swap', indices: [i, minIdx], array: clone(arr) });
    }
  }
  return steps;
}

export function insertionSortSteps(input) {
  const arr = clone(input);
  const steps = [];
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      steps.push({ type: 'compare', indices: [j, j + 1], array: clone(arr) });
      arr[j + 1] = arr[j];
      steps.push({ type: 'shift', indices: [j, j + 1], array: clone(arr) });
      j--;
    }
    arr[j + 1] = key;
    steps.push({ type: 'insert', indices: [j + 1], array: clone(arr) });
  }
  return steps;
}

export const bubbleSortPseudocode = [
  'repeat:',
  '  swapped = false',
  '  for i from 0 to n - 2:',
  '    if arr[i] > arr[i+1]:',
  '      swap(arr[i], arr[i+1])',
  '      swapped = true',
  'until not swapped'
];

export const selectionSortPseudocode = [
  'for i from 0 to n - 2:',
  '  minIndex = i',
  '  for j from i+1 to n - 1:',
  '    if arr[j] < arr[minIndex]:',
  '      minIndex = j',
  '  swap(arr[i], arr[minIndex])'
];

export const insertionSortPseudocode = [
  'for i from 1 to n - 1:',
  '  key = arr[i]',
  '  j = i - 1',
  '  while j >= 0 and arr[j] > key:',
  '    arr[j+1] = arr[j]',
  '    j = j - 1',
  '  arr[j+1] = key'
];

// Merge Sort
export function mergeSortSteps(input) {
  const steps = [];
  const arr = clone(input);
  const n = arr.length;

  function merge(left, mid, right) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;
    while (i < leftArr.length && j < rightArr.length) {
      steps.push({ type: 'compare', indices: [left + i, mid + 1 + j], array: clone(arr) });
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        steps.push({ type: 'merge', indices: [k], array: clone(arr) });
        i++;
      } else {
        arr[k] = rightArr[j];
        steps.push({ type: 'merge', indices: [k], array: clone(arr) });
        j++;
      }
      k++;
    }
    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      steps.push({ type: 'merge', indices: [k], array: clone(arr) });
      i++;
      k++;
    }
    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      steps.push({ type: 'merge', indices: [k], array: clone(arr) });
      j++;
      k++;
    }
  }

  function mergeSortRec(l, r) {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);
    mergeSortRec(l, mid);
    mergeSortRec(mid + 1, r);
    merge(l, mid, r);
  }

  mergeSortRec(0, n - 1);
  return steps;
}

export const mergeSortPseudocode = [
  'mergeSort(arr, l, r):',
  '  if l >= r: return',
  '  mid = (l + r) / 2',
  '  mergeSort(arr, l, mid)',
  '  mergeSort(arr, mid+1, r)',
  '  merge(arr, l, mid, r)'
];

// Counting Sort (assumes non-negative integers)
export function countingSortSteps(input) {
  const steps = [];
  const arr = clone(input);
  const max = Math.max(...arr, 1);
  const count = new Array(max + 1).fill(0);

  for (let i = 0; i < arr.length; i++) {
    count[arr[i]]++;
    steps.push({ type: 'compare', indices: [i], array: clone(arr) });
  }
  let idx = 0;
  for (let k = 0; k <= max; k++) {
    while (count[k] > 0) {
      arr[idx] = k;
      steps.push({ type: 'insert', indices: [idx], array: clone(arr) });
      idx++;
      count[k]--;
    }
  }
  return steps;
}

export const countingSortPseudocode = [
  'count = array of size (max + 1)',
  'for each elem in arr: count[elem]++',
  'for k from 0 to max:',
  '  while count[k] > 0: output.append(k); count[k]--'
];

// Radix Sort (LSD for non-negative integers)
function getDigit(num, place) {
  return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}
function getMaxDigits(arr) {
  const max = Math.max(...arr, 1);
  return max === 0 ? 1 : Math.floor(Math.log10(max)) + 1;
}

export function radixSortSteps(input) {
  const steps = [];
  const arr = clone(input);
  const maxDigits = getMaxDigits(arr);

  for (let d = 0; d < maxDigits; d++) {
    const buckets = Array.from({ length: 10 }, () => []);
    for (let i = 0; i < arr.length; i++) {
      const digit = getDigit(arr[i], d);
      buckets[digit].push(arr[i]);
      steps.push({ type: 'compare', indices: [i], array: clone(arr) });
    }
    let idx = 0;
    for (let b = 0; b < 10; b++) {
      for (const v of buckets[b]) {
        arr[idx] = v;
        steps.push({ type: 'insert', indices: [idx], array: clone(arr) });
        idx++;
      }
    }
  }
  return steps;
}

export const radixSortPseudocode = [
  'for d from 0 to max_digits - 1:',
  '  buckets = 10 empty lists',
  '  for each elem in arr:',
  '    digit = (elem / 10^d) mod 10',
  '    buckets[digit].append(elem)',
  '  arr = concatenate buckets'
];

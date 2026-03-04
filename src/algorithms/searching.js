export function linearSearchSteps(arr, target) {
  const steps = [];
  for (let i = 0; i < arr.length; i++) {
    steps.push({ index: i, found: arr[i] === target });
    if (arr[i] === target) break;
  }
  return steps;
}

export function binarySearchSteps(sortedArr, target) {
  const steps = [];
  let low = 0;
  let high = sortedArr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const value = sortedArr[mid];
    steps.push({ low, mid, high, value, found: value === target });
    if (value === target) break;
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  return steps;
}

export const linearSearchPseudocode = [
  'for i from 0 to n - 1:',
  '  if arr[i] == target:',
  '    return i',
  'return -1'
];

export const binarySearchPseudocode = [
  'low = 0, high = n - 1',
  'while low <= high:',
  '  mid = (low + high) / 2',
  '  if arr[mid] == target: return mid',
  '  else if arr[mid] < target: low = mid + 1',
  '  else: high = mid - 1',
  'return -1'
];

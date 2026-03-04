export function createStack() {
  return [];
}

export function push(stack, value) {
  const next = [...stack, value];
  return next;
}

export function pop(stack) {
  if (stack.length === 0) return { next: stack, popped: null };
  const next = stack.slice(0, -1);
  const popped = stack[stack.length - 1];
  return { next, popped };
}

export function evaluateRPN(expression) {
  if (!expression.trim()) return null;
  const tokens = expression.trim().split(/\s+/);
  const stack = [];
  for (const token of tokens) {
    if (!Number.isNaN(Number(token))) {
      stack.push(Number(token));
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) return NaN;
      switch (token) {
        case '+':
          stack.push(a + b);
          break;
        case '-':
          stack.push(a - b);
          break;
        case '*':
          stack.push(a * b);
          break;
        case '/':
          stack.push(a / b);
          break;
        default:
          return NaN;
      }
    }
  }
  return stack.length === 1 ? stack[0] : NaN;
}

// Infix to Postfix (Reverse Polish Notation) conversion
const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };

export function infixToPostfix(infix) {
  const tokens = infix.replace(/\s+/g, '').match(/(\d+\.?\d*|[+\-*/^()])/g) || [];
  const output = [];
  const opStack = [];
  for (const t of tokens) {
    if (/^\d+\.?\d*$/.test(t)) {
      output.push(t);
    } else if (t === '(') {
      opStack.push(t);
    } else if (t === ')') {
      while (opStack.length && opStack[opStack.length - 1] !== '(') {
        output.push(opStack.pop());
      }
      opStack.pop();
    } else if (['+', '-', '*', '/', '^'].includes(t)) {
      const p = PRECEDENCE[t] || 0;
      while (opStack.length && opStack[opStack.length - 1] !== '(' && (PRECEDENCE[opStack[opStack.length - 1]] || 0) >= p) {
        output.push(opStack.pop());
      }
      opStack.push(t);
    }
  }
  while (opStack.length) output.push(opStack.pop());
  return output.join(' ');
}

// Recursive factorial (returns call stack steps for visualization)
export function factorialWithStack(n) {
  const steps = [];
  function fact(k) {
    steps.push({ n: k, depth: steps.length, op: k <= 1 ? 'base' : 'recurse' });
    if (k <= 1) return 1;
    const sub = fact(k - 1);
    steps.push({ n: k, depth: steps.length, op: 'return', value: k * sub });
    return k * sub;
  }
  const result = fact(n);
  return { steps, result };
}

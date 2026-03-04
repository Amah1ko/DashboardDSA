export function createNode(value, next = null) {
  return { value, next };
}

export function insertAtBeginning(head, value) {
  const newNode = createNode(value, head);
  return newNode;
}

export function deleteNode(head, value) {
  if (!head) return null;
  if (head.value === value) return head.next;
  let current = head;
  while (current.next && current.next.value !== value) {
    current = current.next;
  }
  if (current.next && current.next.value === value) {
    current.next = current.next.next;
  }
  return head;
}

export function toArray(head) {
  const arr = [];
  let current = head;
  while (current) {
    arr.push(current.value);
    current = current.next;
  }
  return arr;
}

export function searchNode(head, value) {
  let current = head;
  let index = 0;
  while (current) {
    if (current.value === value) return index;
    current = current.next;
    index++;
  }
  return -1;
}

// Doubly Linked List
export function createDNode(value, prev = null, next = null) {
  return { value, prev, next };
}

export function dInsertAtBeginning(head, value) {
  const newNode = createDNode(value, null, head);
  if (head) head.prev = newNode;
  return newNode;
}

export function dInsertAtEnd(head, value) {
  const newNode = createDNode(value, null, null);
  if (!head) return newNode;
  let tail = head;
  while (tail.next) tail = tail.next;
  tail.next = newNode;
  newNode.prev = tail;
  return head;
}

export function dDeleteNode(head, value) {
  if (!head) return null;
  let current = head;
  while (current && current.value !== value) current = current.next;
  if (!current) return head;
  if (current.prev) current.prev.next = current.next;
  else head = current.next;
  if (current.next) current.next.prev = current.prev;
  return head;
}

export function dToArray(head) {
  const arr = [];
  let current = head;
  while (current) {
    arr.push(current.value);
    current = current.next;
  }
  return arr;
}

// Circular Linked List (singly)
export function insertAtBeginningCircular(head, value) {
  const newNode = createNode(value, null);
  if (!head) {
    newNode.next = newNode;
    return newNode;
  }
  newNode.next = head;
  let tail = head;
  while (tail.next !== head) tail = tail.next;
  tail.next = newNode;
  return newNode;
}

export function insertAtEndCircular(head, value) {
  const newNode = createNode(value, head || null);
  if (!head) {
    newNode.next = newNode;
    return newNode;
  }
  let tail = head;
  while (tail.next !== head) tail = tail.next;
  tail.next = newNode;
  newNode.next = head;
  return head;
}

export function deleteCircular(head, value) {
  if (!head) return null;
  if (head.value === value) {
    if (head.next === head) return null;
    let tail = head;
    while (tail.next !== head) tail = tail.next;
    tail.next = head.next;
    return head.next;
  }
  let current = head;
  while (current.next !== head && current.next.value !== value) current = current.next;
  if (current.next && current.next.value === value) {
    current.next = current.next.next;
  }
  return head;
}

export function circularToArray(head) {
  if (!head) return [];
  const arr = [];
  let current = head;
  do {
    arr.push(current.value);
    current = current.next;
  } while (current !== head);
  return arr;
}

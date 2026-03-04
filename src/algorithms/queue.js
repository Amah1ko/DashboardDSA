export function createQueue(size = 8) {
  return {
    data: new Array(size).fill(null),
    front: -1,
    rear: -1,
    size
  };
}

export function enqueue(queue, value) {
  const { data, front, rear, size } = queue;
  const nextRear = (rear + 1) % size;
  if (nextRear === front) {
    return { queue, error: 'Queue is full' };
  }
  const nextData = [...data];
  nextData[nextRear] = value;
  let nextFront = front;
  if (front === -1) nextFront = nextRear;
  return {
    queue: { data: nextData, front: nextFront, rear: nextRear, size },
    error: null
  };
}

export function dequeue(queue) {
  const { data, front, rear, size } = queue;
  if (front === -1) {
    return { queue, value: null, error: 'Queue is empty' };
  }
  const value = data[front];
  const nextData = [...data];
  nextData[front] = null;
  if (front === rear) {
    return {
      queue: { data: nextData, front: -1, rear: -1, size },
      value,
      error: null
    };
  }
  const nextFront = (front + 1) % size;
  return {
    queue: { data: nextData, front: nextFront, rear, size },
    value,
    error: null
  };
}

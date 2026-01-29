class MovingAverage {
  constructor(size) {
    this.ints = [];
    this.size = size;
    this.sum = 0;
  }

  next(val) {
    this.ints.push(val);
    this.sum += val;

    if (this.ints.length > this.size) {
      this.sum -= this.ints[this.ints.length - this.size - 1];
    }

    return this.sum / Math.min(this.size, this.ints.length);
  }
}

class MovingAverage {
  constructor(size) {
    this.window = null;
    this.tail = null;
    this.size = size;
    this.sum = 0;
    this.cnt = 0;
  }

  next(val) {
    this.cnt++;
    let node = new Node(val);
    this.sum += val;

    if (this.cnt <= this.size) {
      if (!this.window) {
        this.window = node;
        this.tail = node;
      } else {
        this.tail.next = node;
        this.tail = node;
      }
    } else {
      let rem = this.window.val;
      this.window = this.window.next;
      this.tail.next = node;
      this.tail = node;
      this.sum -= rem;
    }

    return this.sum / Math.min(this.size, this.cnt);
  }
}

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

var countPrimes = function (n) {
  if (n <= 2) return 0;

  // true means "assume prime"
  const isPrime = new Array(n).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let p = 2; p * p < n; p++) {
    if (isPrime[p]) {
      for (let j = p * p; j < n; j += p) {
        isPrime[j] = false;
      }
    }
  }

  let count = 0;
  for (let i = 2; i < n; i++) {
    if (isPrime[i]) count++;
  }

  return count;
};

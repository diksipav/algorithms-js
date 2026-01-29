class PhoneDirectory {
  constructor(maxNumbers) {
    this.slots = new Array(maxNumbers).fill(true);
  }

  get() {
    let i = this.slots.findIndex((elem) => elem);
    if (i > -1) {
      this.slots[i] = false;
    }

    return i;
  }

  check(number) {
    return this.slots[number];
  }

  release(number) {
    this.slots[number] = true;
  }
}

class PhoneDirectory {
  constructor(maxNumbers) {
    this.slots = new Map();

    for (let i = 0; i < maxNumbers; i++) {
      this.slots.set(i, true);
    }
  }

  get() {
    if (!this.slots.size) return -1;

    let keys = this.slots.keys();
    let val = keys.next().value;
    this.slots.delete(val);
    return val;
  }

  check(number) {
    return this.slots.has(number);
  }

  release(number) {
    this.slots.set(number, true);
  }
}

class PhoneDirectory {
  constructor(maxNumbers) {
    this.slots = new Set();

    for (let i = 0; i < maxNumbers; i++) {
      this.slots.add(i);
    }
  }

  get() {
    if (!this.slots.size) return -1;

    let keys = this.slots.keys();
    let val = keys.next().value;
    this.slots.delete(val);
    return val;
  }

  check(number) {
    return this.slots.has(number);
  }

  release(number) {
    this.slots.add(number);
  }
}

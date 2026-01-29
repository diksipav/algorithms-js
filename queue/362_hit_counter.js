class HitCounter {
  constructor() {
    this.hits = new Array();
    this.head = 0;
  }

  hit(timestamp) {
    this.hits.push(timestamp);
  }

  getHits(timestamp) {
    const from = timestamp > 300 ? timestamp - 300 : 0;

    if (from > 0) {
      while (this.hits[this.head] <= from && this.head < this.hits.length) {
        this.head++;
      }
    }

    return this.hits.length - this.head;
  }
}

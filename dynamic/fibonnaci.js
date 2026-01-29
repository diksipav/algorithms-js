// no memoization O(n^2)
function fibonacci_no_memo(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;

  return fibonacci(n - 1) + fibonacci(n - 2);
}

function fibonacci(n) {
  memo = new Map(); // const memo = {};
  return fib(n, memo);
}

function fib(i, memo) {
  if (i === 0 || i === 1) return i;

  let val = memo.get(i);
  if (!val) {
    memo.set(i, fib(i - 1, memo) + fib(i - 2, memo));
  }

  return memo.get(i);
}

console.log(fibonacci(3));
console.log(fibonacci(10));
console.log(fibonacci(4));
console.log(fibonacci(5));

function fibonacci_bottom_up_memo(n) {
  if (n === 0 || n === 1) return n;

  const memo = new Map();
  memo.set(0, 0);
  memo.set(1, 1);

  for (i = 2; i < n; i++) {
    memo.set(i, memo.get(i - 1) + memo.get(i - 2));
  }
  return memo.get(n - 1) + memo.get(n - 2);
}

function fibonacci_bottom_up(n) {
  if (n === 0 || n === 1) return n;

  let prev_prev = 0;
  let prev = 1;

  for (i = 2; i < n; i++) {
    const temp = prev;
    prev = prev + prev_prev;
    prev_prev = temp;
  }
  return prev + prev_prev;
}

console.log(fibonacci_bottom_up(3));
console.log(fibonacci_bottom_up(10));
console.log(fibonacci_bottom_up(4));
console.log(fibonacci_bottom_up(5));

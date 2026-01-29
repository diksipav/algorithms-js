function x(y) {
  let isBusy = false;
  let currentPromise;
  return () => {
    if (!isBusy) {
      isBusy = true;
      currentPromise = y();
      currentPromise.finally(() => (isBusy = false));
    }
    return currentPromise;
  };
}

function sleepAndLog() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("hello world");
      resolve();
    }, 2000);
  });
}
(async () => {
  let z = x(sleepAndLog);
  // z();
  // z();
  await z();
  await z();
})();

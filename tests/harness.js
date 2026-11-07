// Tiny test harness: t(name, fn) registers; run(suite) executes sequentially and sets a non-zero exit code on failure.
const tests = []; let failed = 0;
exports.t = (name, fn) => tests.push([name, fn]);
exports.run = async (suite) => {
  for (const [name, fn] of tests) {
    try { await fn(); console.log('ok   ' + suite + ': ' + name); }
    catch (e) { failed++; console.log('FAIL ' + suite + ': ' + name + '\n     ' + String(e && e.stack || e).split('\n').slice(0, 4).join('\n     ')); }
  }
  if (failed) process.exitCode = 1;
};

const audit = require('./audit.js');
const assert = require('node:assert/strict');
const cases = [
 ['wait(1)', ['R01']],
 ['task.wait(1)\nobject:wait()', []],
 ['-- wait()\nprint(1)', ['R04']],
 ['--[=[\nspawn(f)\n]=]\ndelay(1,f)', ['R02']],
 ['local s = "warn(1)"', []],
 ['local s = [[wait()]]', []],
 ['event:connect(f)', ['R03']],
 ['folder:WaitForChild("Label")', ['R05']],
 ['folder:WaitForChild("Label", 5)', []],
 ['task.spawn(f)\ntask.delay(1,f)', []],
 ['warn(wait())', ['R01','R04']]
];
for (const [source, ids] of cases) assert.deepEqual(audit(source).map(x=>x.id),ids);
assert.equal(audit(cases[3][0])[0].line,4);
console.log('12 tests OK');

const fs = require('node:fs');
const path = require('node:path');
const audit = require('./audit.js');

function scan(name) {
  const stat = fs.lstatSync(name);
  if (stat.isSymbolicLink()) return;
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(name).sort()) {
      if (!['.git', 'node_modules'].includes(entry)) scan(path.join(name, entry));
    }
  } else if (stat.isFile() && /\.luau?$/i.test(name)) {
    for (const hit of audit(fs.readFileSync(name, 'utf8'))) {
      console.log(`${name}:${hit.line}:${hit.column} ${hit.id} ${hit.message}`);
      process.exitCode = 1;
    }
  }
}

try {
  if (process.argv.length < 3) throw Error('Usage: node check.js <file or directory> [...]');
  process.argv.slice(2).forEach(scan);
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}

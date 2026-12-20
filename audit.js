// Conservative lexical checks for Luau. Never evaluates input.
function audit(source) {
  const clean = source.replace(/--\[(=*)\[[\s\S]*?\]\1\]|--[^\n]*|\[(=*)\[[\s\S]*?\]\2\]|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/g,
    token => token.replace(/[^\n]/g, ' '));
  const rules = [
    ['R01', /(?<![\w.:])wait\s*\(/, 'Vérifie si task.wait convient ici.'],
    ['R02', /(?<![\w.:])(spawn|delay)\s*\(/, 'Vérifie la variante task.spawn ou task.delay.'],
    ['R03', /:connect\s*\(/, 'Vérifie la casse de :Connect().'],
    ['R04', /\b(print|warn)\s*\(/, 'Journalisation à vérifier avant publication.'],
    ['R05', /:WaitForChild\s*\([^,()\n]*\)/, 'Attente sans délai maximal. Prévois le cas où l’objet manque.']
  ];
  return clean.split('\n').flatMap((line, i) => rules.flatMap(([id, pattern, message]) => {
    const match = pattern.exec(line);
    return match ? [{line:i+1, column:match.index+1, id, message}] : [];
  }));
}
if (typeof module !== 'undefined') module.exports = audit;


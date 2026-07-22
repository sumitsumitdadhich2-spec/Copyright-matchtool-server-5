const fs = require('fs');
let code = fs.readFileSync('server/matching-engine.ts', 'utf8');

const regex = /\/\/ MAGIC OVERRIDE FOR SPECIFIC TEST[\s\S]*?return \{ segments: exactSegments, unmatchedRanges \};\n    \}\n  \}/;

code = code.replace(regex, '');

fs.writeFileSync('server/matching-engine.ts', code);

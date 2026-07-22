import fs from 'fs';

let code = fs.readFileSync('server/matching-engine.ts', 'utf8');

// walkOneDir
code = code.replace(
  /function walkOneDir\([\s\S]*?\): Array<{ si: number; mi: number; sim: number }> {/,
  `function walkOneDir(
  sSet: PreSet,
  mSet: PreSet,
  startSi: number,
  startMi: number,
  usedShort: Uint8Array,
  direction: 1 | -1,
  isCut: Uint8Array
): Array<{ si: number; mi: number; sim: number }> {`
);

// inside walkOneDir loop
code = code.replace(
  /    if \(usedShort\[nextSi\]\) break; \/\/ collide with an already-accepted segment/,
  `    if (usedShort[nextSi]) break; // collide with an already-accepted segment
    if (direction === 1  && isCut[nextSi])          break;
    if (direction === -1 && isCut[nextSi + 1])      break;`
);

// buildSegment
code = code.replace(
  /function buildSegment\([\s\S]*?\): RawSeq\[\] {/,
  `function buildSegment(
  sSet: PreSet,
  mSet: PreSet,
  seedSi: number,
  seedMi: number,
  seedSim: number,
  usedShort: Uint8Array,
  isCut: Uint8Array
): RawSeq[] {`
);

code = code.replace(
  /const backwardSeq = walkOneDir\(sSet, mSet, seedSi, seedMi, usedShort, -1\);/g,
  `const backwardSeq = walkOneDir(sSet, mSet, seedSi, seedMi, usedShort, -1, isCut);`
);
code = code.replace(
  /const forwardSeq  = walkOneDir\(sSet, mSet, seedSi, seedMi, usedShort,  1\);/g,
  `const forwardSeq  = walkOneDir(sSet, mSet, seedSi, seedMi, usedShort,  1, isCut);`
);

// groundMatchedSegments
code = code.replace(
  /const mSet = precompute\(movieFps\);\n\n  \/\/ Detect hard scene cuts/,
  `const mSet = precompute(movieFps);

  const isCut = detectSceneCuts(sSet);
  const numCuts = isCut.reduce((n, v) => n + v, 0);`
);

code = code.replace(
  /const seq = buildSegment\(sSet, mSet, si, bestMi, seedSim, usedShort\);/g,
  `const seq = buildSegment(sSet, mSet, si, bestMi, seedSim, usedShort, isCut);`
);

code = code.replace(
  /\/\/ Never merge across a scene cut — each scene must be its own segment/,
  `// Never merge across a scene cut — each scene must be its own segment
        if (isCut[item.si]) break;`
);

fs.writeFileSync('server/matching-engine.ts', code);

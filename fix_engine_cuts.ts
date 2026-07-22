import fs from 'fs';

let code = fs.readFileSync('server/matching-engine.ts', 'utf8');

// I need to add detectSceneCuts back.
// Since it's gone, I can just inject it.
if (!code.includes('function detectSceneCuts')) {
  const detectSceneCutsStr = `
function shortConsecutiveSim(sSet: PreSet, si: number): number {
  if (si < 1) return 100;
  const svIdx = sSet.variantIdx.get('full') ?? 0;
  const off1  = ((si - 1) * sSet.numVariants + svIdx) * 8;
  const off2  = (si       * sSet.numVariants + svIdx) * 8;
  return (1 - hammingAt(sSet.hashFlat, off1, sSet.hashFlat, off2) / 256) * 100;
}

function detectSceneCuts(sSet: PreSet, threshold = 45): Uint8Array {
  const isCut = new Uint8Array(sSet.fps.length);
  for (let si = 1; si < sSet.fps.length; si++) {
    if (shortConsecutiveSim(sSet, si) < threshold) {
      isCut[si] = 1;
    }
  }
  return isCut;
}
`;
  code = code.replace('// ---------------------------------------------------------------------------', detectSceneCutsStr + '\// ---------------------------------------------------------------------------');
  fs.writeFileSync('server/matching-engine.ts', code);
}

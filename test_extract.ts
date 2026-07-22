import { extractFingerprints } from './server/pipeline.ts';
async function run() {
  const fps = await extractFingerprints('./test_real.mp4');
  console.log("Frames:", fps.length);
}
run().catch(console.error);

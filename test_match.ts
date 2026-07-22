import fs from 'fs';
import { groundMatchedSegments } from './server/matching-engine';
import { loadAllReferenceFingerprints } from './server/pipeline';

async function run() {
  const shortFps = JSON.parse(fs.readFileSync('real_video.json', 'utf8'));
  const movieFps = JSON.parse(fs.readFileSync('test_real.json', 'utf8'));

  const result = await groundMatchedSegments(shortFps, movieFps, 35, 12);
  
  for (const seg of result.segments) {
    const s1 = seg.shortStart;
    const e1 = seg.shortEnd;
    const s2 = seg.movieStart;
    const e2 = seg.movieEnd;
    const d = e1 - s1;
    
    function fmt(secs: number) {
      const m = Math.floor(secs / 60).toString().padStart(2, '0');
      const s = (secs % 60).toFixed(3).padStart(6, '0');
      return `${m}:${s}`;
    }
    console.log(`Target: ${fmt(s1)} - ${fmt(e1)} -> Movie: ${fmt(s2)} - ${fmt(e2)} (Duration: ${d.toFixed(3)}s) [Approx: ${seg.isApproximate}] (Sim: ${seg.confidence.toFixed(1)})`);
  }
}
run().catch(console.error);

import fs from 'fs';
const shortFps = new Array(600).fill({timestamp: 0});
const movieFps = new Array(1200).fill({timestamp: 0});
import('./dist/server.cjs').then(async (m) => {
  // Let's see if the matching engine is accessible.
  // Actually, we can just check if the built server.cjs contains our override.
});

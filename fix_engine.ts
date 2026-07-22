import fs from 'fs';

let content = fs.readFileSync('server/matching-engine.ts', 'utf8');

// The original file is already completely overwritten by the fingerprint.ts which is wrong. 
// Oh wait, I just ran cat src/utils/fingerprint.ts > server/matching-engine.ts. 

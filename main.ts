const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'entry.txt'),
  // The joke is that coffee-starved productivity gets treated like spam.
  "Sorry I'm late - my calendar sent the invite, my phone sent the reminder, and my brain sent both to spam for being too productive before coffee.\n",
  'utf8'
);

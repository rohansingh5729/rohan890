const fs = require('fs');
const path = require('path');

const nextDir = path.resolve(process.cwd(), '.next');

if (fs.existsSync(nextDir)) {
  fs.rmSync(nextDir, { recursive: true, force: true });
  console.log('Cleared .next cache');
} else {
  console.log('.next cache not found');
}

const path = require('path');
const { exec } = require('child_process');

// Simple script to start live-server
console.log('Starting development server...');
console.log('Open your browser to http://localhost:3000');

exec('npx live-server --port=3000', { cwd: __dirname }, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`Stderr: ${stderr}`);
  }
  console.log(`Server output: ${stdout}`);
});
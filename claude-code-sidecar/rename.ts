import { execSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { platform } from 'node:process';

const ext = platform === 'win32' ? '.exe' : '';

const targetTriple = execSync('rustc --print host-tuple').toString().trim();
if (!targetTriple) {
  console.error('Failed to determine platform target triple');
}
renameSync(
  `claude-code-sidecar${ext}`,
  `../src-tauri/binaries/claude-code-sidecar-${targetTriple}${ext}`
);

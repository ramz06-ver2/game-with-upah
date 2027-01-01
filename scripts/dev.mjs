import { spawn } from 'node:child_process';
import { join } from 'node:path';

const procs = [];

function run(label, color, args) {
  const child = spawn(process.execPath, args, {
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, FORCE_COLOR: '1' },
  });
  const prefix = `\x1b[${color}m[${label}]\x1b[0m `;
  child.stdout.on('data', (chunk) => {
    for (const line of chunk.toString().split(/\r?\n/)) {
      if (line) process.stdout.write(prefix + line + '\n');
    }
  });
  child.stderr.on('data', (chunk) => {
    for (const line of chunk.toString().split(/\r?\n/)) {
      if (line) process.stderr.write(prefix + line + '\n');
    }
  });
  child.on('exit', (code) => {
    if (code && code !== 0) {
      process.stdout.write(`${prefix}exited with code ${code}\n`);
    }
  });
  procs.push(child);
  return child;
}

run('SERVER', '33', ['server/index.js']);
run('VITE', '36', [join('node_modules', 'vite', 'bin', 'vite.js')]);

function shutdown() {
  for (const p of procs) {
    if (!p.killed) {
      try {
        p.kill('SIGTERM');
      } catch {
        // ignore
      }
    }
  }
  setTimeout(() => process.exit(0), 200);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

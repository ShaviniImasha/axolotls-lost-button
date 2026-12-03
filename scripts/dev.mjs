import { spawn } from 'node:child_process';

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const commands = [
  ['run', 'dev', '--workspace', 'frontend'],
  ['run', 'dev', '--workspace', 'backend'],
];

const children = commands.map((args) => spawn(npm, args, {
  stdio: 'inherit',
  shell: process.platform === 'win32',
}));

const stop = () => children.forEach((child) => child.kill('SIGINT'));
process.on('SIGINT', stop);
process.on('SIGTERM', stop);

const exitCode = await Promise.race(children.map((child) => new Promise((resolve) => {
  child.on('exit', (code) => resolve(code ?? 1));
})));
stop();
process.exit(exitCode);

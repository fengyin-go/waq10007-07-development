import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';

const edition = process.argv[2];
if (!edition || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,39}$/.test(edition)) {
  throw new Error('请提供刊次编号，例如 journal-07。');
}

const releaseDir = resolve('editions');
const target = join(releaseDir, edition);
await mkdir(releaseDir, { recursive: true });
const output = await stat(target).catch(error => {
  if (error.code !== 'ENOENT') throw error;
});
if (output) throw new Error(`刊次 ${edition} 已经打包。`);

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const location = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(location));
    if (entry.isFile()) files.push(location);
  }
  return files.sort();
}

const staging = await mkdtemp(join(releaseDir, '.assemble-'));
try {
  const built = join(staging, 'build');
  const publicSite = join(staging, 'reader-site');
  const editorArchive = join(staging, 'editor-archive');
  await mkdir(editorArchive);
  execFileSync('npm', ['run', 'build', '--', '--outDir', built], {
    env: { ...process.env, INTERNAL_DEBUG: '1' },
    stdio: 'inherit',
  });
  const assets = [];
  for (const file of await listFiles(built)) {
    const path = relative(built, file);
    if (!path.endsWith('.map')) {
      await cp(file, join(publicSite, path));
      continue;
    }
    const script = path.slice(0, -4);
    const scriptHash = createHash('sha256').update(await readFile(join(built, script))).digest('hex');
    await cp(file, join(editorArchive, path));
    assets.push({ script, sha256: scriptHash, map: path });
  }
  await writeFile(join(editorArchive, 'build-index.json'), JSON.stringify({ edition, assets }, null, 2) + '\n');
  await rm(built, { recursive: true });
  await rename(staging, target);
  console.log(`刊次 ${edition} 已打包，读者站和编发档已分开，编发档收录 ${assets.length} 份构建映射。`);
} finally {
  await rm(staging, { force: true, recursive: true });
}

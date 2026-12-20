import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const catalogPath = path.resolve('catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
const clips = catalog.clips || [];

const outDir = path.resolve('videos');
fs.mkdirSync(outDir, { recursive: true });

console.log(`Bundling Remotion project for ${clips.length} clips...`);
const bundleLocation = await bundle({
  entryPoint: path.resolve('src/remotion/index.ts'),
});

for (let i = 0; i < clips.length; i++) {
  const clip = clips[i];
  const outputLocation = path.join(outDir, `${clip.clip_id}.mp4`);
  if (fs.existsSync(outputLocation) && fs.statSync(outputLocation).size > 10000) {
    console.log(`[${i + 1}/${clips.length}] Skipping existing ${clip.clip_id}.mp4`);
    continue;
  }

  const inputProps = {
    clip_id: clip.clip_id,
    category: clip.category || 'nba-qa',
    title: clip.title || clip.clip_id,
    transcript: clip.transcript || '',
    tags: clip.tags || [],
  };

  console.log(`[${i + 1}/${clips.length}] Rendering ${clip.clip_id}.mp4...`);
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'BasketballClip',
    inputProps,
    browserExecutable: CHROME_PATH,
  });

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation,
    inputProps,
    browserExecutable: CHROME_PATH,
    concurrency: 8,
  });
}

console.log('All clips rendered successfully!');

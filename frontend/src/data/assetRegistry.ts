import { ASSET_GROUPS, type AssetGroup, type AssetName } from './names';

export { ASSET_GROUPS };
export type { AssetGroup, AssetName };

const urls = import.meta.glob('../assets/svg/**/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const raws = import.meta.glob('../assets/svg/**/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;


const groupOf = new Map<AssetName, AssetGroup>();
for (const group of Object.keys(ASSET_GROUPS) as AssetGroup[]) {
  for (const name of ASSET_GROUPS[group]) groupOf.set(name, group);
}

const keyFor = (name: AssetName) => `../assets/svg/${groupOf.get(name)}/${name}.svg`;

export function isAssetName(name: unknown): name is AssetName {
  return typeof name === 'string' && groupOf.has(name as AssetName) && Boolean(urls[keyFor(name as AssetName)]);
}

export function assetUrl(name: AssetName | string | null | undefined): string {
  const safeName: AssetName = isAssetName(name) ? name : 'axolotl-happy';
  const url = urls[keyFor(safeName)];
  if (!url) throw new Error(`Missing bundled asset: ${safeName}`);
  return url;
}

export function assetSvg(name: AssetName): string {
  const svg = raws[keyFor(name)];
  if (!svg) throw new Error(`Unknown asset: ${name}`);
  return svg;
}

export function loadAssetImage(name: AssetName): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load asset: ${name}`));
    img.src = assetUrl(name);
  });
}

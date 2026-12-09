import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

const snippets = import.meta.glob<{ default?: ComponentType }>('./*/*.{ts,tsx}');

const params = new URLSearchParams(location.search);
const lib = params.get('lib');
const chart = params.get('chart');
const load = snippets[`./${lib}/${chart}.${lib === 'recharts' ? 'tsx' : 'ts'}`];
if (!load) throw new Error(`no migration snippet for ${lib}/${chart}`);

const root = document.getElementById('root')!;
if (lib === 'recharts') {
  const { default: Chart } = await load();
  if (!Chart) throw new Error(`${lib}/${chart} has no default export`);
  createRoot(root).render(<Chart />);
} else {
  root.append(document.createElement('canvas'));
  await load();
}

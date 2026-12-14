import { readFile, writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';
import { instance } from '@viz-js/viz';

const dot = await readFile('docs/dependency-graph.dot', 'utf8');
const graphviz = await instance();
const svg = graphviz.renderString(dot, { format: 'svg' });
const png = new Resvg(svg, {
  fitTo: { mode: 'width', value: 2400 },
  font: { defaultFontFamily: 'Arial', sansSerifFamily: 'Arial' }
}).render().asPng();
await writeFile('docs/dependency-graph.png', png);
await writeFile('docs/dependency-graph.svg', svg);
console.log('Grafo de ReservaLab generado en docs/ en formato DOT, SVG y PNG.');

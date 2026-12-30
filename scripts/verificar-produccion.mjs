import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const prohibidos = ['__academiaQA', '/qa/intercambio', 'berries', 'Grand Line'];
const archivos = [];

function recorrer(dir) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else archivos.push(ruta);
  }
}

recorrer(dist);
const texto = archivos.map((ruta) => readFileSync(ruta, 'utf8')).join('\n');
const encontrados = prohibidos.filter((termino) => texto.includes(termino));
if (encontrados.length > 0) {
  console.error(`Producción contiene términos prohibidos: ${encontrados.join(', ')}`);
  process.exit(1);
}
console.log(`OK producción: ${archivos.length} archivos, sin API QA ni identidad pirata.`);

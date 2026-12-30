import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const servidor = spawn('npm', ['run', 'preview', '--', '--port', '4174'], { stdio: 'ignore' });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
await esperar(2500);
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1280, height: 900 } });
const capturas = [];
async function captura(titulo, descripcion) {
  await pagina.waitForTimeout(350);
  const buffer = await pagina.screenshot({ type: 'jpeg', quality: 78, fullPage: true });
  capturas.push({ titulo, descripcion, src: `data:image/jpeg;base64,${buffer.toString('base64')}` });
}
try {
  await pagina.goto('http://127.0.0.1:4174/');
  await captura('1. Selector sin perfiles', 'Estado inicial, máximo 5 y aviso de alias inventado.');
  await pagina.getByRole('button', { name: 'Crear perfil' }).click();
  await pagina.getByLabel('Alias inventado').fill('Nova');
  await pagina.getByRole('radio', { name: 'Heroína', exact: true }).check();
  await pagina.getByLabel('Coleta alta con mechones azules').check();
  await pagina.getByLabel('Tono 3').check();
  await pagina.getByLabel('Azul y dorado').check();
  await captura('2. Crear perfil y avatar', 'Vista previa real por capas: base, traje y peinado. 128 combinaciones.');
  await pagina.getByRole('button', { name: 'Continuar' }).click();
  await captura('3. Crear PIN de adulto', 'PIN obligatorio de 4 dígitos al crear el primer perfil.');
  await pagina.getByLabel('PIN de 4 dígitos', { exact: true }).fill('2468');
  await pagina.getByLabel('Repite el PIN').fill('2468');
  await pagina.getByRole('button', { name: 'Crear PIN' }).click();
  await captura('4. Clave de recuperación', 'Clave sintética de esta captura, mostrada una sola vez y guardada solo como verificador.');
  await pagina.getByLabel('La he guardado en un lugar seguro').check();
  await pagina.getByRole('button', { name: 'Terminar' }).click();
  await captura('5. Perfil activo', 'Avatar guardado; aventura marcada como futura S2, sin fingir juego.');
  await pagina.getByRole('button', { name: 'Cambiar de perfil' }).click();
  await captura('6. Selector con perfil', 'Perfil persistido en IndexedDB con avatar compuesto.');
  await pagina.getByRole('button', { name: 'Panel de adulto' }).click();
  await captura('7. Panel de adulto', 'Perfiles, ajustes, seguridad y huecos honestos de progreso S4 y JSON S9.');
  await pagina.getByRole('button', { name: 'Borrar perfil' }).click();
  await captura('8. Borrar, primera confirmación', 'Aviso de irreversibilidad antes de pedir PIN.');
  await pagina.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await captura('9. Borrar, segunda confirmación', 'Reautenticación con PIN de adulto.');
  await pagina.getByRole('button', { name: 'Cancelar' }).click();
  await pagina.getByRole('button', { name: 'Cerrar sesión de adulto' }).click();
  await pagina.getByRole('button', { name: 'Panel de adulto' }).click();
  await captura('10. Entrada con PIN', 'Sesión de adulto de 10 minutos y enlace de recuperación.');
  await pagina.getByRole('button', { name: 'He olvidado el PIN' }).click();
  await captura('11. Recuperación', 'Clave de recuperación sin puerta trasera.');
  await pagina.getByRole('button', { name: 'Ruta S2-S10' }).click();
  await captura('12. Ruta futura', 'S2-S10 marcados como futuros; accesorios en standby.');
  await pagina.setViewportSize({ width: 390, height: 844 });
  await pagina.getByRole('button', { name: 'Perfiles' }).click();
  await captura('13. Selector móvil', 'Fondo móvil aportado y diseño responsive.');
} finally {
  await navegador.close();
  servidor.kill();
}
const secciones = capturas
  .map((c) => `<section><h2>${c.titulo}</h2><p>${c.descripcion}</p><img src="${c.src}" alt="Captura real: ${c.titulo}" /></section>`)
  .join('\n');
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Recorrido Sprint 1 — Academia de Superhéroes Mate 6.º</title>
<style>body{font-family:system-ui,sans-serif;margin:0;background:#eef6ff;color:#10233f}main{width:min(1100px,calc(100% - 2rem));margin:auto;padding:2rem 0}section{background:#fff;border:2px solid #b9d4ef;border-radius:1.2rem;padding:1.2rem;margin:1.2rem 0}img{width:100%;height:auto;border:1px solid #b9d4ef;border-radius:.8rem}h1{font-size:clamp(2rem,6vw,4rem)}</style></head>
<body><main><h1>Recorrido del Sprint 1</h1><p>Capturas reales de la aplicación en Chromium con datos sintéticos. Pasa por todas las pantallas y estados de S1. Mapa, motor, economía, corazones, héroes, villanos, Omega, progreso detallado y JSON son sprints futuros y no se fingen. Accesorios en standby.</p>${secciones}</main></body></html>`;
writeFileSync(new URL('../docs/recorrido-s1.html', import.meta.url), html);
mkdirSync('/home/hatch/workspace/your_files/academia-superheroes-mate-6-s1', { recursive: true });
writeFileSync('/home/hatch/workspace/your_files/academia-superheroes-mate-6-s1/recorrido-s1.html', html);
writeFileSync(
  '/home/hatch/workspace/your_files/academia-superheroes-mate-6-s1/LEEME.md',
  '# Sprint 1\n\nAbre `recorrido-s1.html` en el navegador. No necesita internet. Muestra capturas reales de todas las pantallas de S1 con datos sintéticos.\n',
);
console.log(`Recorrido S1: ${capturas.length} capturas, ${html.length} bytes`);

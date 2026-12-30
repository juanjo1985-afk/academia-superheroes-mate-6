import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const servidor = spawn('npm', ['run', 'preview', '--', '--port', '4174'], { stdio: 'ignore' });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
await esperar(2500);
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1280, height: 820 } });
const capturas = [];
async function captura(titulo, descripcion) {
  await pagina.waitForTimeout(350);
  const buffer = await pagina.screenshot({ type: 'jpeg', quality: 30, fullPage: true });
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
  await captura('5. Mapa de la Academia', '6 zonas, primera abierta, resto bloqueadas por estrellas, saldo y progreso. Fondo del mapa y las 6 zonas con imagen real (S2 completo 8/8).');
  await pagina.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await captura('6. Zona abierta y temas en orden', 'MAT-01 disponible, siguientes bloqueados, progreso 0 % y 0 de 11 temas.');
  await pagina.getByRole('button', { name: 'Empezar MAT-01' }).click();
  await captura('7. Explicación breve del tema', 'Explicación provisional no validada y reglas del reto.');
  await pagina.getByRole('button', { name: 'Empezar el reto' }).click();
  await captura('8. Reto, primera pregunta', 'Fondo del reto real, respuesta escrita, 3 intentos y progreso de la sesión.');
  await pagina.getByLabel('Tu respuesta').fill('999');
  await pagina.getByRole('button', { name: 'Comprobar respuesta' }).click();
  await captura('9. Fallo con ayuda progresiva', 'Pista suave y −1 corazón tras el fallo; imagen de fallo pendiente.');
  const respuestas = ['7000','6.000 + 40 + 0,2 + 0,008','3,09 < 3,109 < 3,9','No: 0,45 < 0,50.','6000','8.000 + 30 + 0,4 + 0,006.','2,053 < 2,305 < 2,35.','80000','700.000 + 9.000 + 300 + 6','90.099 < 90.909 < 99.009'];
  for (const [indice, respuesta] of respuestas.entries()) {
    await pagina.getByLabel('Tu respuesta').fill(respuesta);
    await pagina.getByRole('button', { name: 'Comprobar respuesta' }).click();
    if (indice === 0) await captura('10. Acierto', 'Feedback de acierto; imagen pendiente con fallback.');
    await pagina.getByRole('button', { name: indice === respuestas.length - 1 ? 'Ver resultado' : 'Siguiente pregunta' }).click();
  }
  await captura('11. Tema completado y estrella', 'Mayoría superada y 1 estrella ganada.');
  await pagina.getByRole('button', { name: 'Volver a la zona' }).click();
  await captura('12. Zona con progreso', 'MAT-01 completado, MAT-02 abierto, 9 % de la zona.');
  await pagina.getByRole('button', { name: 'Mi progreso' }).click();
  await captura('13. Mi progreso', 'Porcentaje, estrellas, créditos, zonas e historial.');
  await pagina.getByRole('button', { name: 'Ir al repaso' }).click();
  await captura('14. Repaso, introducción', 'Errores propios primero, refuerzo después, sin pérdida de corazones y recompensa diaria.');
  await pagina.getByRole('button', { name: 'Empezar el repaso' }).click();
  await captura('15. Repaso, primera pregunta', 'Sesión de 5 preguntas con ayuda progresiva.');
  await pagina.getByRole('button', { name: 'Salir del repaso' }).click();
  await pagina.getByRole('button', { name: 'Volver al mapa' }).click();
  await pagina.evaluate(async () => {
    const bd = await new Promise((resolve, reject) => { const q = indexedDB.open('academia-superheroes-mate-6', 2); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    const perfiles = await new Promise((resolve, reject) => { const q = bd.transaction('perfiles').objectStore('perfiles').getAll(); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    perfiles[0].economia.estrellasSaldo = 10; perfiles[0].corazones.actuales = 0; perfiles[0].corazones.ultimaRecuperacionEn = new Date().toISOString(); perfiles[0].erroresPendientes = ['EJ-MAT01-T01','EJ-MAT01-T02','EJ-MAT01-T03','EJ-MAT01-T04','EJ-MAT01-T05'];
    await new Promise((resolve, reject) => { const tx = bd.transaction('perfiles', 'readwrite'); tx.objectStore('perfiles').put(perfiles[0]); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
    bd.close();
  });
  await pagina.reload();
  await pagina.getByRole('button', { name: 'Entrar como Nova' }).click();
  await captura('16. Mapa sin corazones', 'Saldo sintético de 10 estrellas y 0 de 5 corazones: retos nuevos bloqueados, repaso y teoría abiertos.');
  await pagina.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await pagina.getByRole('button', { name: 'Repasar MAT-01' }).click();
  await captura('17. Teoría abierta, reto bloqueado', 'Sin corazones se lee la explicación pero no se empieza el reto.');
  await pagina.getByRole('button', { name: 'Ir al repaso' }).click();
  await captura('18. Repaso con errores pendientes', '5 errores propios en la sesión.');
  await pagina.getByRole('button', { name: 'Empezar el repaso' }).click();
  await pagina.getByLabel('Tu respuesta').fill('999');
  await pagina.getByRole('button', { name: 'Comprobar respuesta' }).click();
  await captura('19. Fallo en repaso sin perder corazón', 'Ayuda progresiva y corazones intactos.');
  const respuestasRepaso = ['7000','6.000 + 40 + 0,2 + 0,008','3,09 < 3,109 < 3,9','No: 0,45 < 0,50.','6000'];
  for (const [indice, respuesta] of respuestasRepaso.entries()) {
    await pagina.getByLabel('Tu respuesta').fill(respuesta);
    await pagina.getByRole('button', { name: 'Comprobar respuesta' }).click();
    if (indice === 0) await captura('20. Acierto en repaso', 'Error superado.');
    await pagina.getByRole('button', { name: indice === respuestasRepaso.length - 1 ? 'Ver resultado del repaso' : 'Siguiente pregunta' }).click();
  }
  await captura('21. Repaso completado', '+1 corazón y 1 estrella una vez al día; errores resueltos.');
  await pagina.getByRole('button', { name: 'Volver al mapa' }).click();
  await pagina.getByRole('button', { name: 'Abrir por 5 estrellas' }).click();
  await captura('22. Confirmar gasto de estrellas', 'Coste, saldo actual y saldo resultante antes de abrir.');
  await pagina.getByRole('button', { name: 'Abrir zona' }).click();
  await captura('23. Zona abierta gastando estrellas', 'Laboratorio de Fracciones abierto; temas en orden.');
  await pagina.getByRole('button', { name: 'Volver al mapa' }).click();
  await pagina.getByRole('button', { name: 'Cambiar de perfil' }).click();
  await captura('24. Selector con perfil', 'Perfil persistido en IndexedDB con avatar compuesto.');
  await pagina.getByRole('button', { name: 'Panel de adulto' }).click();
  if (await pagina.getByRole('heading', { name: 'Introduce el PIN de adulto' }).isVisible().catch(() => false)) {
    await pagina.getByLabel('PIN de 4 dígitos', { exact: true }).fill('2468');
    await pagina.getByRole('button', { name: 'Entrar', exact: true }).click();
  }
  await captura('25. Panel de adulto', 'Perfiles, ajustes, seguridad y progreso, corazones y hueco honesto de JSON S9.');
  await pagina.getByRole('button', { name: 'Borrar perfil' }).click();
  await captura('26. Borrar, primera confirmación', 'Aviso de irreversibilidad antes de pedir PIN.');
  await pagina.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await captura('27. Borrar, segunda confirmación', 'Reautenticación con PIN de adulto.');
  await pagina.getByRole('button', { name: 'Cancelar' }).click();
  await pagina.getByRole('button', { name: 'Cerrar sesión de adulto' }).click();
  await pagina.getByRole('button', { name: 'Panel de adulto' }).click();
  await captura('28. Entrada con PIN', 'Sesión de adulto de 10 minutos y enlace de recuperación.');
  await pagina.getByRole('button', { name: 'He olvidado el PIN' }).click();
  await captura('29. Recuperación', 'Clave de recuperación sin puerta trasera.');
  await pagina.getByRole('button', { name: 'Ruta S6-S10' }).click();
  await captura('30. Ruta futura', 'S6-S10 marcados como futuros; accesorios en standby.');
  await pagina.setViewportSize({ width: 390, height: 844 });
  await pagina.getByRole('button', { name: 'Perfiles' }).click();
  await pagina.getByRole('button', { name: 'Entrar como Nova' }).click();
  await captura('31. Mapa móvil', 'Corazones, saldos y tarjetas responsive con fondo de mapa móvil real.');
} finally {
  await navegador.close();
  servidor.kill();
}
const secciones = capturas
  .map((c) => `<section><h2>${c.titulo}</h2><p>${c.descripcion}</p><img src="${c.src}" alt="Captura real: ${c.titulo}" /></section>`)
  .join('\n');
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Recorrido Sprint 5 — Academia de Superhéroes Mate 6.º</title>
<style>body{font-family:system-ui,sans-serif;margin:0;background:#eef6ff;color:#10233f}main{width:min(1100px,calc(100% - 2rem));margin:auto;padding:2rem 0}section{background:#fff;border:2px solid #b9d4ef;border-radius:1.2rem;padding:1.2rem;margin:1.2rem 0}img{width:100%;height:auto;border:1px solid #b9d4ef;border-radius:.8rem}h1{font-size:clamp(2rem,6vw,4rem)}</style></head>
<body><main><h1>Recorrido del Sprint 5</h1><p>Capturas reales de la aplicación en Chromium con datos sintéticos. Pasa por todas las pantallas y estados de S5: corazones, bloqueo sin corazones, teoría abierta y repaso de errores y refuerzo con recompensa diaria. Integradas las 8 imágenes de S2 (fondo del mapa escritorio/móvil y zonas 1-6) y fondo del reto escritorio/móvil, acierto y fallo amable de S3; las 10 restantes de S3-S5 se muestran con fallback por código. Héroes, villanos, Omega y JSON son sprints futuros y no se fingen. Accesorios en standby.</p>${secciones}</main></body></html>`;
writeFileSync(new URL('../docs/recorrido-s5.html', import.meta.url), html);
mkdirSync('/home/hatch/workspace/your_files/academia-superheroes-mate-6-s5', { recursive: true });
writeFileSync('/home/hatch/workspace/your_files/academia-superheroes-mate-6-s5/recorrido-s5.html', html);
writeFileSync(
  '/home/hatch/workspace/your_files/academia-superheroes-mate-6-s5/LEEME.md',
  '# Sprint 5\n\nAbre `recorrido-s5.html` en el navegador. No necesita internet. Muestra capturas reales de todas las pantallas de S5 con datos sintéticos.\n',
);
console.log(`Recorrido S5: ${capturas.length} capturas, ${html.length} bytes`);

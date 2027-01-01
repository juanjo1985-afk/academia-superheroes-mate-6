import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const servidor = spawn('npm', ['run', 'preview', '--', '--port', '4174', '--bypass-lock'], { stdio: 'ignore' });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i=0;i<60;i++){try{const r=await fetch('http://127.0.0.1:4174/');if(r.ok)break;}catch{} await esperar(500);}
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1280, height: 820 } });
const capturas = [];
async function captura(titulo, descripcion) {
  await pagina.waitForTimeout(350);
  const buffer = await pagina.screenshot({ type: 'jpeg', quality: 5, fullPage: true });
  capturas.push({ titulo, descripcion, src: `data:image/jpeg;base64,${buffer.toString('base64')}` });
}
try {
  await pagina.goto('http://127.0.0.1:4174/');
  await captura('1. Selector sin perfiles', 'Estado inicial con banner corto alumno, máximo 5 y alias inventado.');
  await pagina.getByRole('button', { name: 'Ajustes' }).click();
  await captura('1a. Ajustes sin PIN y TTS', 'Accesibilidad sin PIN de adulto, lectura en voz alta activada y botón Probar la voz.');
  await captura('1a2. Privacidad local en Ajustes', 'Responsable, finalidad, solo dispositivo, sin cesión, borrado y JSON en claro documentado.');
  await pagina.getByRole('button', { name: 'Perfiles' }).first().click();
  await pagina.locator('.nav-mas summary').click();
  await pagina.getByRole('button', { name: 'Publicación' }).click();
  await captura('1b. Publicación S10', 'GitHub Pages preparado, NO_VALIDADO, privacidad local, castellano con catalán desactivado, imágenes completas, responsable y MIT solo código.');
  await pagina.getByRole('button', { name: 'Perfiles' }).first().click();
  await pagina.getByRole('button', { name: 'Crear perfil' }).click();
  await pagina.getByLabel('Alias inventado').fill('Nova');
  await pagina.getByRole('radio', { name: 'Heroína', exact: true }).check();
  await pagina.getByLabel('Coleta alta con mechones azules').check();
  await pagina.getByLabel('Medio', { exact: true }).check();
  await pagina.getByLabel('Azul y dorado').check();
  await captura('2. Crear perfil y avatar', 'Vista previa real por capas: base, traje y peinado. 128 combinaciones.');
  await pagina.getByRole('button', { name: 'Continuar' }).click();
  await captura('2b. Mapa sin PIN de adulto', 'UX-D: el primer perfil llega directamente al mapa; nav alumno y adulto bajo Más con candado.');
  await pagina.locator('.nav-mas summary').click();
  await captura('2c. Nav por rol con Más abierto', 'Panel de adulto y Publicación bajo Más 🔒, fuera de la nav principal del alumno.');
  await pagina.getByRole('button', { name: 'Panel de adulto' }).click();
  await captura('3. Crear PIN de adulto', 'UX-D: PIN de 6 a 8 dígitos la primera vez que se entra en la zona de adulto.');
  await pagina.getByLabel('PIN de adulto de 6 a 8 dígitos', { exact: true }).fill('246810');
  await pagina.getByLabel('Repite el PIN').fill('246810');
  await pagina.getByRole('button', { name: 'Crear PIN' }).click();
  await captura('4. Clave de recuperación ineludible', 'Pantalla completa sin navegación, copiar/descargar y checkbox obligatorio «La he guardado en un sitio seguro».');
  await pagina.getByLabel('La he guardado en un sitio seguro').check();
  await pagina.getByRole('button', { name: 'Continuar' }).click();
  await captura('4b. Panel de adulto tras la clave', 'Tras guardar la clave se entra en el panel de adulto.');
  await pagina.getByRole('button', { name: 'Mapa', exact: true }).click();
  await captura('5. Mapa de la Academia', '6 zonas, primera abierta, resto bloqueadas por estrellas, saldo y progreso, y tarjeta «Algo grande te espera al final» sin revelar Omega. Fondo del mapa y las 6 zonas con imagen real (S2 completo 8/8).');
  await pagina.getByRole('button', { name: 'Mi progreso', exact: true }).click();
  await captura('5b. Progreso día 1 sin metajuego', 'UX-D revelación progresiva: sin Equipo/Villanos/Omega en nav; empty states con CTA y «¿Qué es esto?» con energía como término único.');
  await pagina.getByRole('button', { name: 'Mapa', exact: true }).click();
  await pagina.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await captura('6. Zona abierta y temas en orden', 'MAT-01 disponible, siguientes bloqueados, progreso 0 % y 0 de 11 temas.');
  await pagina.getByRole('button', { name: 'Empezar MAT-01', exact: true }).click();
  await captura('7. Explicación real del tema', 'Idea clave, ejemplo, error frecuente, comprobación, Escuchar y nota: escrita por Muse, pendiente de validación docente.');
  await pagina.getByRole('button', { name: 'Empezar el reto' }).click();
  await captura('8. Reto, primera pregunta', 'Fondo del reto real, respuesta escrita, 3 intentos y progreso de la sesión.');
  await pagina.getByLabel('Tu respuesta').fill('999');
  await pagina.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await captura('9. Fallo con ayuda progresiva', 'Ayuda específica del ejercicio y −1 corazón tras el fallo; imagen de fallo amable real.');
  const respuestas = ['7000','6.000 + 40 + 0,2 + 0,008','3,09 < 3,109 < 3,9','No: 0,45 < 0,50.','6000','8.000 + 30 + 0,4 + 0,006.','2,053 < 2,305 < 2,35.','80000','700.000 + 9.000 + 300 + 6','90.099 < 90.909 < 99.009'];
  for (const [indice, respuesta] of respuestas.entries()) {
    await pagina.getByLabel('Tu respuesta').fill(respuesta);
    await pagina.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
    if (indice === 0) await captura('10. Acierto', 'Feedback de acierto con imagen real.');
    await pagina.getByRole('button', { name: indice === respuestas.length - 1 ? 'Ver resultado' : 'Siguiente ejercicio' }).click();
  }
  await captura('11. Tema completado y estrella', 'Mayoría superada, 1 estrella ganada e imagen de tema completado real.');
  await pagina.getByRole('button', { name: 'Volver a la zona' }).click();
  await captura('12. Zona con progreso', 'MAT-01 completado, MAT-02 abierto, 9 % de la zona.');
  await pagina.getByRole('button', { name: 'Mi progreso', exact: true }).click();
  await captura('13. Mi progreso', 'Fondo de progreso real, porcentaje, estrellas, energía (término único UX-D), zonas e historial.');
  await pagina.getByRole('button', { name: 'Ir al repaso' }).click();
  await captura('14. Repaso, introducción', 'Errores propios primero, refuerzo después, sin pérdida de corazones y recompensa diaria.');
  await pagina.getByRole('button', { name: 'Empezar el repaso' }).click();
  await captura('15. Repaso, primera pregunta', 'Sesión de 5 preguntas con ayuda progresiva.');
  await pagina.getByRole('button', { name: 'Salir del repaso' }).click();
  await captura('15b. Salir con confirmación P1', 'Diálogo: avance guardado y reanudar donde se dejó.');
  await pagina.getByRole('button', { name: 'Salir y reanudar luego' }).click();
  await pagina.getByRole('button', { name: 'Volver al mapa' }).click();
  await pagina.evaluate(async () => {
    const bd = await new Promise((resolve, reject) => { const q = indexedDB.open('academia-superheroes-mate-6', 2); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    const perfiles = await new Promise((resolve, reject) => { const q = bd.transaction('perfiles').objectStore('perfiles').getAll(); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    perfiles[0].economia.estrellasSaldo = 10; perfiles[0].economia.estrellasHistoricas = 20; perfiles[0].corazones.actuales = 0; perfiles[0].corazones.ultimaRecuperacionEn = new Date().toISOString(); perfiles[0].erroresPendientes = ['EJ-MAT01-T01','EJ-MAT01-T02','EJ-MAT01-T03','EJ-MAT01-T04','EJ-MAT01-T05'];
    for (let i = 1; i <= 11; i += 1) { const codigo = `MAT-${String(i).padStart(2, '0')}`; perfiles[0].progresoTemas[codigo] = { codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10, estrellaGanada: true, actualizadoEn: new Date().toISOString() }; }
    await new Promise((resolve, reject) => { const tx = bd.transaction('perfiles', 'readwrite'); tx.objectStore('perfiles').put(perfiles[0]); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
    bd.close();
  });
  await pagina.reload();
  await pagina.getByRole('button', { name: 'Entrar como Nova' }).click();
  await captura('16. Mapa sin corazones', 'Saldo sintético de 10 estrellas y 0 de 5 corazones: retos nuevos bloqueados, repaso y teoría abiertos.');
  await pagina.getByRole('button', { name: 'Equipo', exact: true }).click();
  await captura('16b. Equipo de héroes', 'Equipo revelado al completar la primera zona; empty state «Aún sin héroes» con CTA y 6 héroes por 1 estrella.');
  await pagina.locator('[data-reclutar-heroe="voltix"]').click();
  await captura('16c. Confirmar reclutamiento', 'Coste 1 estrella, saldo actual y resultante antes de reclutar.');
  await pagina.getByRole('button', { name: 'Reclutar héroe' }).click();
  await pagina.locator('[data-reclutar-heroe="quantor"]').click();
  await pagina.getByRole('button', { name: 'Reclutar héroe' }).click();
  await pagina.getByRole('button', { name: 'Activar a Quantor' }).click();
  await captura('16d. Héroe activo cambiado', 'Voltix y Quantor reclutados; Quantor activo con +50 % de energía.');
  await pagina.getByRole('button', { name: 'Volver al mapa' }).click();
  await pagina.getByRole('button', { name: 'Entrar en Centro de Poder Numérico' }).click();
  await pagina.getByRole('button', { name: 'Repasar MAT-01' }).click();
  await captura('17. Teoría abierta, reto bloqueado', 'Sin corazones se lee la explicación pero no se empieza el reto.');
  await pagina.getByRole('button', { name: 'Ir al repaso' }).click();
  await captura('18. Repaso con errores pendientes', '5 errores propios en la sesión.');
  await pagina.getByRole('button', { name: 'Empezar el repaso' }).click();
  await pagina.getByLabel('Tu respuesta').fill('999');
  await pagina.getByLabel('Tu respuesta').press('Enter');
  await captura('19. Fallo en repaso sin perder corazón', 'Ayuda progresiva y corazones intactos.');
  const respuestasRepaso = ['7000','6.000 + 40 + 0,2 + 0,008','3,09 < 3,109 < 3,9','No: 0,45 < 0,50.','6000'];
  for (const [indice, respuesta] of respuestasRepaso.entries()) {
    await pagina.getByLabel('Tu respuesta').fill(respuesta);
    await pagina.getByLabel('Tu respuesta').press('Enter');
    if (indice === 0) await captura('20. Acierto en repaso', 'Error superado.');
    await pagina.getByRole('button', { name: indice === respuestasRepaso.length - 1 ? 'Ver resultado del repaso' : 'Siguiente ejercicio' }).click();
  }
  await captura('21. Repaso completado', 'Fondo de repaso y corazón recuperado reales; +1 corazón y 1 estrella una vez al día.');

  await pagina.evaluate(async () => {
    const bd = await new Promise((resolve, reject) => { const q = indexedDB.open('academia-superheroes-mate-6', 2); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    const perfiles = await new Promise((resolve, reject) => { const q = bd.transaction('perfiles').objectStore('perfiles').getAll(); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    perfiles[0].corazones.actuales = 5; perfiles[0].corazones.ultimaRecuperacionEn = new Date().toISOString();
    for (let i = 1; i <= 11; i += 1) { const codigo = `MAT-${String(i).padStart(2, '0')}`; perfiles[0].progresoTemas[codigo] = { codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10, estrellaGanada: true, actualizadoEn: new Date().toISOString() }; }
    await new Promise((resolve, reject) => { const tx = bd.transaction('perfiles', 'readwrite'); tx.objectStore('perfiles').put(perfiles[0]); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
    bd.close();
  });
  await pagina.reload();
  await pagina.getByRole('button', { name: 'Entrar como Nova' }).click();
  await captura('21b. Mapa con villano disponible', 'Zona 1 completada en datos sintéticos: Caos Numérico disponible en su tarjeta; resto bloqueados.');
  await pagina.getByRole('button', { name: 'Villanos', exact: true }).click();
  await captura('21c. Villanos de zona', '6 villanos con estado bloqueado, disponible o ganado; 6 villanos con imagen real.');
  await pagina.locator('[data-villano="caos-numerico"]').click();
  await captura('21d. Detalle del villano', 'Reglas del combate: 10 preguntas, mayoría 6, 3 intentos y corazones.');
  await pagina.getByRole('button', { name: 'Empezar el combate' }).click();
  await captura('21e. Combate, primera pregunta', 'Pregunta de la zona con héroe activo, aciertos necesarios y corazones.');
  await pagina.getByLabel('Tu respuesta').fill('999');
  await pagina.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await captura('21f. Fallo en combate', '−1 corazón y ayuda progresiva, igual que en el reto.');
  const respuestasCombate = ['7000','8,38','34','−5 < −2 < 0 < +1','31,55','102','8, resto 1','256','6, 12, 18, 24, 30.','sí; no divisible por 2, 3 o 5 (basta probar primos hasta √31).'];
  for (const [indice, respuesta] of respuestasCombate.entries()) {
    await pagina.getByLabel('Tu respuesta').fill(respuesta);
    await pagina.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
    if (indice === 0) await captura('21g. Acierto en combate', 'Buen golpe al villano.');
    await pagina.getByRole('button', { name: indice === respuestasCombate.length - 1 ? 'Ver resultado del combate' : 'Siguiente ejercicio' }).click();
  }
  await captura('21h. Villano derrotado', 'Mayoría superada, 1 estrella única y energía; repetir daría misma energía.');
  await pagina.getByRole('button', { name: 'Volver a villanos' }).click();
  await captura('21i. Villano ganado en la lista', 'Caos Numérico ganado, 1 de 6; el resto sigue bloqueado.');

  await pagina.evaluate(async () => {
    const bd = await new Promise((resolve, reject) => { const q = indexedDB.open('academia-superheroes-mate-6', 2); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    const perfiles = await new Promise((resolve, reject) => { const q = bd.transaction('perfiles').objectStore('perfiles').getAll(); q.onsuccess = () => resolve(q.result); q.onerror = () => reject(q.error); });
    perfiles[0].corazones.actuales = 5; perfiles[0].corazones.ultimaRecuperacionEn = new Date().toISOString();
    for (let i = 1; i <= 54; i += 1) { const codigo = `MAT-${String(i).padStart(2, '0')}`; perfiles[0].progresoTemas[codigo] = { codigoMat: codigo, estado: 'completado', intentos: 10, aciertos: 10, estrellaGanada: true, actualizadoEn: new Date().toISOString() }; }
    perfiles[0].zonasAbiertas = ['zona-1','zona-2','zona-3','zona-4','zona-5','zona-6'];
    for (const villano of Object.values(perfiles[0].villanos)) { villano.derrotado = true; villano.combates = 1; villano.derrotadoEn = new Date().toISOString(); villano.recompensaAplicada = true; }
    await new Promise((resolve, reject) => { const tx = bd.transaction('perfiles', 'readwrite'); tx.objectStore('perfiles').put(perfiles[0]); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
    bd.close();
  });
  await pagina.reload();
  await pagina.getByRole('button', { name: 'Entrar como Nova' }).click();
  await captura('21j. Mapa con Omega disponible', '54 temas y 6 villanos en datos sintéticos: Omega Prime disponible en el mapa.');
  await pagina.getByRole('button', { name: 'Omega', exact: true }).click();
  await captura('21k. Omega Prime disponible', 'Reglas del combate final: 30 preguntas, 5 por zona, solo se gana con 30 de 30, 150 de energía e insignia sin mascota.');
  await pagina.getByRole('button', { name: 'Empezar el combate final' }).click();
  await captura('21l. Combate final, primera pregunta', 'Pregunta de la zona 1 con héroe activo, aciertos y corazones.');
  await pagina.getByLabel('Tu respuesta').fill('999');
  await pagina.getByRole('button', { name: /Comprobar respuesta|Probar otra vez/ }).click();
  await captura('21m. Fallo en el combate final', '−1 corazón y ayuda progresiva, igual que con los villanos.');
  const respuestasOmega = ['7.000','8,38','34','−5 < −2 < 0 < +1','31,55','5 partes coloreadas de 6','12/20','5/8','5/7','3/10','35 €; cada entrada cuesta 7 €.','0,6 y 60 %.','30 €; 40 × 0,75.','30 m.','3 kg por 9,60 €: 3,20 €/kg frente a 3,50 €/kg.','Jarra graduada.','4,6 m.','15 cm.','135 min.','Agudo, recto y obtuso.','6 lados.','8 cm.','6.','90°.','I.','Solución razonada. 17 y 21','Solución razonada. 11','Solución razonada. x = 23','Solución razonada. 12 €','Solución razonada. Iniciar → sumar 3 a 4 → mostrar 7.'];
  for (const [indice, respuesta] of respuestasOmega.entries()) {
    await pagina.getByLabel('Tu respuesta').fill(respuesta);
    await pagina.getByLabel('Tu respuesta').press('Enter');
    if (indice === 0) await captura('21n. Acierto en el combate final', 'Buen golpe a Omega Prime.');
    await pagina.getByRole('button', { name: indice === respuestasOmega.length - 1 ? 'Ver resultado del combate final' : 'Siguiente ejercicio' }).click();
  }
  await captura('21o. Omega Prime derrotado', '30 de 30: insignia Omega y 150 de energía, sin mascota. Repetir 30 de 30 daría 50 de energía.');
  await pagina.getByRole('button', { name: 'Mi progreso', exact: true }).first().click();
  await captura('21p. Mi progreso con insignia Omega', 'Omega ganado, mejor 30 de 30 e insignia conseguida en Mi progreso.');
  await pagina.getByRole('button', { name: 'Volver al mapa' }).click();
  await pagina.getByRole('button', { name: 'Entrar en Laboratorio de Fracciones' }).click();
  await captura('22. Zona completada', 'Laboratorio de Fracciones completado en datos sintéticos, villano ganado y temas en orden.');
  await pagina.getByRole('button', { name: 'Volver al mapa' }).click();
  await pagina.getByRole('button', { name: 'Cambiar de perfil' }).click();
  await captura('24. Selector con perfil', 'Perfil persistido en IndexedDB con avatar compuesto.');
  await pagina.locator('.nav-mas summary').click();
  await pagina.getByRole('button', { name: 'Panel de adulto' }).click();
  if (await pagina.getByRole('heading', { name: 'Introduce el PIN de adulto' }).isVisible().catch(() => false)) {
    await pagina.getByLabel('PIN de adulto', { exact: true }).fill('246810');
    await pagina.getByRole('button', { name: 'Entrar', exact: true }).click();
  }
  await captura('25. Panel de adulto con JSON S9', 'Perfiles con Exportar JSON, importación de un perfil con PIN, ajustes, seguridad y progreso.');
  await pagina.getByRole('button', { name: 'Exportar JSON de Nova' }).click();
  await captura('25b. Exportar perfil con PIN', 'Diálogo accesible: un solo perfil, sin PIN, hash ni clave de recuperación.');
  await pagina.getByLabel('PIN de adulto para exportar').fill('246810');
  const descargaPromise = pagina.waitForEvent('download');
  await pagina.getByRole('button', { name: 'Descargar JSON' }).click();
  const descarga = await Promise.race([
    descargaPromise,
    pagina.waitForTimeout(5000).then(async () => { throw new Error(`Sin descarga. Texto visible: ${(await pagina.locator('body').innerText()).slice(0, 2000)}`); }),
  ]);
  const rutaDescarga = await descarga.path();
  await captura('25c. JSON descargado', 'Confirmación tras descargar el JSON de Nova con PIN correcto.');
  await pagina.getByLabel('Archivo JSON del perfil').setInputFiles(rutaDescarga);
  await pagina.getByLabel('PIN de adulto para revisar la importación').fill('246810');
  await pagina.getByRole('button', { name: 'Revisar archivo' }).click();
  await captura('25d. Vista previa de importación', 'Alias en conflicto: elegir añadir como Nova 2 o sustituir Nova, con resumen de progreso y PIN de confirmación.');
  await pagina.getByLabel(/Añadir como perfil nuevo/).check();
  await pagina.getByLabel('PIN de adulto para confirmar la importación').fill('246810');
  await pagina.getByRole('button', { name: 'Importar perfil' }).click();
  await captura('25e. Perfil importado añadido', 'Nova 2 importado sin sobrescribir Nova; validación estricta y escritura transaccional.');
  await pagina.getByLabel('Archivo JSON del perfil').setInputFiles({ name: 'malo.json', mimeType: 'application/json', buffer: Buffer.from('{"pin":"2468"}') });
  await pagina.getByLabel('PIN de adulto para revisar la importación').fill('246810');
  await pagina.getByRole('button', { name: 'Revisar archivo' }).click();
  await captura('25f. Importación rechazada sin cambios', 'Archivo con campo secreto rechazado; no se ha importado nada.');
  await pagina.getByLabel('Contraste alto').check();
  await pagina.getByLabel('Texto grande').check();
  await pagina.getByLabel('Movimiento reducido').check();
  await captura('25g. Panel con ajustes de accesibilidad', 'Contraste alto, texto grande y movimiento reducido activados; axe WCAG 2.2 AA en E2E.');
  await pagina.getByLabel('Contraste alto').uncheck();
  await pagina.getByLabel('Texto grande').uncheck();
  await pagina.getByLabel('Movimiento reducido').uncheck();
  await pagina.getByRole('button', { name: 'Borrar perfil de Nova', exact: true }).click();
  await captura('26. Borrar, primera confirmación', 'Aviso de irreversibilidad antes de pedir PIN.');
  await pagina.getByRole('button', { name: 'Entiendo, continuar' }).click();
  await captura('27. Borrar, segunda confirmación', 'Reautenticación con PIN de adulto.');
  await pagina.getByRole('button', { name: 'Cancelar' }).click();
  await pagina.getByRole('button', { name: 'Cerrar sesión de adulto' }).click();
  await pagina.locator('.nav-mas summary').click();
  await pagina.getByRole('button', { name: 'Panel de adulto' }).click();
  await captura('28. Entrada con PIN', 'Sesión de adulto de 10 minutos y enlace de recuperación.');
  await pagina.getByRole('button', { name: 'He olvidado el PIN' }).click();
  await captura('29. Recuperación', 'Clave de recuperación sin puerta trasera.');
  await pagina.getByRole('button', { name: 'Publicación' }).click();
  await captura('30. Publicación y ruta S0-S10', 'S10 esta entrega; activación Pages y repo público manuales; accesorios en standby.');
  await pagina.getByRole('button', { name: 'Glosario', exact: true }).click();
  await captura('30b. Glosario completo', '108 términos NO_VALIDADO derivados de los 54 temas, agrupados por zona y tema, buscable y filtrable.');
  await pagina.getByLabel('Buscar en el glosario').fill('perimetro');
  await captura('30c. Glosario con búsqueda', 'Búsqueda sin acentos: perímetro y área de MAT-29.');
  await pagina.getByRole('button', { name: 'Limpiar filtros' }).click();
  await pagina.getByLabel('Tema', { exact: true }).selectOption('MAT-29');
  await captura('30d. Glosario filtrado por tema', 'Filtro por tema MAT-29: 2 de 108 términos.');
  await pagina.setViewportSize({ width: 360, height: 640 });
  await pagina.getByRole('button', { name: 'Perfiles' }).first().click();
  await pagina.getByRole('button', { name: 'Entrar como Nova', exact: true }).click();
  await captura('31. Mapa Mate 8 360×640', 'Mate 8: cabecera compacta, nav desplazable y tarjetas responsive sin desbordamiento de página.');
  await pagina.getByRole('button', { name: 'Omega', exact: true }).click();
  await captura('32. Omega móvil', 'Omega ganado e insignia en móvil Mate 8.');
} finally {
  await navegador.close();
  servidor.kill();
}
const secciones = capturas
  .map((c) => `<section><h2>${c.titulo}</h2><p>${c.descripcion}</p><img src="${c.src}" alt="Captura real: ${c.titulo}" /></section>`)
  .join('\n');
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Recorrido Sprint UX-D — Academia de Superhéroes Mate 6.º</title>
<style>body{font-family:system-ui,sans-serif;margin:0;background:#eef6ff;color:#10233f}main{width:min(1100px,calc(100% - 2rem));margin:auto;padding:2rem 0}section{background:#fff;border:2px solid #b9d4ef;border-radius:1.2rem;padding:1.2rem;margin:1.2rem 0}img{width:100%;height:auto;border:1px solid #b9d4ef;border-radius:.8rem}h1{font-size:clamp(2rem,6vw,4rem)}</style></head>
<body><main><h1>Recorrido del Sprint UX-D</h1><p>Capturas reales de la aplicación en Chromium con datos sintéticos. Pasa por todas las pantallas y estados hasta S10, glosario y cambios UX-D (revelación progresiva del metajuego, empty states con CTA, contraste sobre fondos, economía unificada en energía con «¿Qué es esto?», toggles con estado y diálogos con retorno de foco) y UX-C/UX-B y P1: Omega por niveles, dominio, repaso espaciado, energía con uso, reanudar, modo simple, opciones mezcladas, apoyo visual/bloc y PIN de perfil: ajustes sin PIN/TTS, explicaciones reales NO_VALIDADO, ayudas específicas, corazones 30 min/repaso y economía solvente: publicación NO_VALIDADO, glosario de 108 términos, Omega, villanos, equipo, corazones y repaso, exportación/importación JSON con PIN y ajustes de accesibilidad. Imágenes S1-S5 completas e integradas; imágenes S1-S8 completas. Accesorios en standby.</p>${secciones}</main></body></html>`;
writeFileSync(new URL('../docs/recorrido-ux-d.html', import.meta.url), html);
mkdirSync('/home/hatch/workspace/your_files/academia-superheroes-mate-6-ux-d', { recursive: true });
writeFileSync('/home/hatch/workspace/your_files/academia-superheroes-mate-6-ux-d/recorrido-ux-d.html', html);
writeFileSync(
  '/home/hatch/workspace/your_files/academia-superheroes-mate-6-ux-d/LEEME.md',
  '# Sprint UX-D\n\nAbre `recorrido-ux-d.html` en el navegador. No necesita internet. Muestra capturas reales de todas las pantallas hasta S10 y cambios UX-D (revelación progresiva del metajuego, empty states con CTA, contraste sobre fondos, economía unificada en energía con «¿Qué es esto?», toggles con estado y diálogos con retorno de foco) y UX-C/UX-B y P1: Omega por niveles, dominio, repaso espaciado, energía con uso, reanudar, modo simple, opciones mezcladas, apoyo visual/bloc y PIN de perfil con datos sintéticos, incluida publicación NO_VALIDADO, importación/exportación JSON y glosario buscable de 108 términos.\n',
);
console.log(`Recorrido UX-D: ${capturas.length} capturas, ${html.length} bytes`);

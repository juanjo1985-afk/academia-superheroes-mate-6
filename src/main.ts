import './estilos/base.css';
import { IMAGENES } from './activos/imagenes';
import { montarAplicacion } from './pantallas/aplicacion';

document.documentElement.style.setProperty('--fondo-escritorio', `url("${IMAGENES['fondo-escritorio']}")`);
document.documentElement.style.setProperty('--fondo-movil', `url("${IMAGENES['fondo-movil']}")`);
const raiz = document.querySelector<HTMLElement>('#app');
if (!raiz) throw new Error('Falta el contenedor principal #app.');
void montarAplicacion(raiz);

if (import.meta.env.VITE_QA === '1') {
  void import('./qa/api').then((modulo) => modulo.instalarQa());
}

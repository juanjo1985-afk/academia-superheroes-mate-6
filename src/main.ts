import './estilos/base.css';
import { montarInicio } from './pantallas/inicio';

const raiz = document.querySelector<HTMLElement>('#app');
if (!raiz) throw new Error('Falta el contenedor principal #app.');
montarInicio(raiz);

if (import.meta.env.VITE_QA === '1') {
  void import('./qa/api').then((modulo) => modulo.instalarQa());
}

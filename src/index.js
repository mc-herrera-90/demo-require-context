import { Gallery } from './gallery';
import './assets/style.css';


window.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('#root');
  root.appendChild(Gallery());
});

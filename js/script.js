import { initHeroText } from './hero.js';
import { createMatrixRain } from './rain.js';

initHeroText();

const canvas = document.getElementById('matrix');
const rain = createMatrixRain(canvas);
rain.start();

console.log('WQL❤️');

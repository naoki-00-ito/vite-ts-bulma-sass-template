import './styles/index.scss';
import testConsole from './scripts/test-console.ts';

window.addEventListener('load', () => {
  testConsole('End Load');
});

document.addEventListener('DOMContentLoaded', () => {
  testConsole('End DOMContentLoad');
});

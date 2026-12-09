
const fs = require('node:fs');
const path = require('node:path');

const carpeta = path.join(__dirname, 'dist');

fs.mkdirSync(carpeta, { recursive: true });

fs.copyFileSync(
  path.join(__dirname, 'app.js'),
  path.join(carpeta, 'app.js')
);

console.log('Construcción completada correctamente');

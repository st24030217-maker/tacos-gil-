// Genera el menú en PDF a partir de menu-data.js:  node herramientas/generar-pdf.js
const puppeteer = require('puppeteer-core'), path = require('path');
const { pathToFileURL } = require('url');
const RAIZ = path.join(__dirname, '..');
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
  const p = await b.newPage();
  await p.goto(pathToFileURL(path.join(RAIZ, 'menu-pdf.html')).href, { waitUntil: 'networkidle0' });
  await p.evaluate(() => document.fonts.ready);
  const salida = path.join(RAIZ, 'menu-gils.pdf');
  await p.pdf({ path: salida, format: 'letter', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('PDF listo:', salida);
})();

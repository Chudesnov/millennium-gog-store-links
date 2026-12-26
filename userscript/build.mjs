// Joins the extension's files into one userscript: node userscript/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

const script = `${read('header.js').replace('{version}', JSON.parse(read('../manifest.json')).version)}
(() => {
${read('debug.js')}
try { // TEMPORARY, like debug.js
${read('shim.js')}
${read('../background.js')}
${read('../content.js')}
const style = document.createElement('style');
style.textContent = \`
${read('../content.css')}\`;
document.head.append(style);
} catch (error) { debug('crash', error); }
})();
`;
writeFileSync(new URL('steam-gog.user.js', import.meta.url), script);

// Joins the extension's files into one userscript: node userscript/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

const script = `${read('header.js').replace('{version}', JSON.parse(read('../manifest.json')).version)}
(() => {
${read('shim.js')}
${read('../background.js')}
${read('../content.js')}
GM.addStyle(\`
${read('../content.css')}\`);
})();
`;
writeFileSync(new URL('steam-gog.user.js', import.meta.url), script);

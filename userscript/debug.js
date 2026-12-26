// TEMPORARY: shows progress and errors on the page, because phones have no console.

function debug(...parts) {
  let box = document.querySelector('#gog-debug');
  if (!box) {
    box = document.createElement('pre');
    box.id = 'gog-debug';
    box.style.cssText = 'position:fixed;inset:auto 0 0;z-index:2147483647;margin:0;padding:8px;max-height:40vh;overflow:auto;background:#000;color:#0f0;font:12px/1.4 monospace;white-space:pre-wrap;overflow-wrap:anywhere';
    box.onclick = () => box.remove();
    (document.body ?? document.documentElement).append(box);
  }
  box.append(`${parts.join(' ')}\n`);
}

const console = { error: debug };
debug('GOG script', GM.info?.script?.version, '| manager', GM.info?.scriptHandler, GM.info?.version, '| tap to close');
debug(
  'page', location.pathname, document.readyState,
  '| lang', document.documentElement.lang,
  '| place', !!document.querySelector('#game_area_purchase'),
  '| config', !!document.querySelector('#application_config'),
);

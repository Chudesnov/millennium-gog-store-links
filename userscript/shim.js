// Stand-ins for the extension APIs, so background.js and content.js run unchanged.

async function fetch(url) {
  const { status, responseText } = await GM.xmlHttpRequest({ url, method: 'GET', anonymous: true });
  return { status, url, ok: status === 200, json: () => JSON.parse(responseText) };
}

let listener;
const chrome = {
  runtime: {
    onMessage: { addListener: (callback) => (listener = callback) },
    sendMessage: (message) => new Promise((resolve) => listener(message, null, resolve)),
  },
};

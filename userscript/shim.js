// Stand-ins for the extension APIs, so background.js and content.js run unchanged.

function fetch(url) {
  // Older versions of Userscripts don't return a promise, so this uses callbacks.
  return new Promise((resolve, reject) => {
    const fail = () => reject(new Error(`No response: ${url}`));
    GM.xmlHttpRequest({
      method: 'GET',
      url,
      anonymous: true,
      timeout: 30e3,
      onload: ({ status, responseText }) =>
        resolve({ status, url, ok: status === 200, json: () => JSON.parse(responseText) }),
      onerror: fail,
      ontimeout: fail,
    });
  });
}

let listener;
const chrome = {
  runtime: {
    onMessage: { addListener: (callback) => (listener = callback) },
    sendMessage: (message) => new Promise((resolve) => listener(message, null, resolve)),
  },
};

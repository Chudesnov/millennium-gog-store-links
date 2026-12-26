// Stand-ins for the extension APIs, so background.js and content.js run unchanged.

function fetch(url) {
  // Older versions of Userscripts don't return a promise, so this uses callbacks.
  return new Promise((resolve, reject) => {
    const fail = (reason) => () => reject(new Error(`${reason}: ${url}`));
    debug('request', url); // TEMPORARY
    GM.xmlHttpRequest({
      method: 'GET',
      url,
      anonymous: true,
      timeout: 30e3,
      onload: ({ status, responseText }) => {
        debug('HTTP', status, responseText?.length, 'chars'); // TEMPORARY
        resolve({ status, url, ok: status === 200, json: () => JSON.parse(responseText) });
      },
      onerror: fail('Network error'),
      ontimeout: fail('Timeout'),
    });
  });
}

let listener;
const chrome = {
  runtime: {
    onMessage: { addListener: (callback) => (listener = callback) },
    sendMessage: async (message) => {
      const response = await new Promise((resolve) => listener(message, null, resolve));
      debug('result', JSON.stringify(response)); // TEMPORARY
      return response;
    },
  },
};

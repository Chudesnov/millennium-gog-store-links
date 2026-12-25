// GOG's APIs don't allow requests from Steam pages, so they are made here.

async function getJson(url, params = {}) {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, { credentials: 'omit' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.url}`);
  return response.json();
}

const normalize = (title) => title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/** The GOG product for a Steam app, or null if GOG doesn't sell it. */
async function findOffer({ appId, countryCode }) {
  const steam = await getJson(`https://gamesdb.gog.com/platforms/steam/external_releases/${appId}`);
  if (steam?.type !== 'game') return null;
  const gogIds = steam.game.releases.filter((r) => r.platform_id === 'gog').map((r) => r.external_id);
  if (!gogIds.length) return null;

  const title = steam.title['*'];
  const { products } = await getJson('https://catalog.gog.com/v1/catalog', {
    query: `like:${title.replace(/[^\p{L}\p{N}']+/gu, ' ').trim()}`, // commas etc. are query syntax
    productType: 'in:game,pack',
    limit: 20,
    countryCode,
    locale: 'en-US',
  });
  // Some games (Cyberpunk 2077, The Witcher 3) are sold only as a pack with a different ID.
  const onSale = products.filter((p) => p.price);
  const product =
    onSale.find((p) => gogIds.includes(p.id)) ??
    onSale.find((p) => normalize(p.title) === normalize(title));
  if (!product) return null;

  // The catalog's own prices are in USD; here the local currency comes first.
  const prices = await getJson('https://api.gog.com/products/prices', { ids: product.id, countryCode });
  const { currency, basePrice, finalPrice } = prices._embedded.items[0]._embedded.prices[0];
  return {
    title: product.title,
    url: product.storeLink,
    currency: currency.code,
    basePrice: parseInt(basePrice) / 100, // "1999 USD"
    finalPrice: parseInt(finalPrice) / 100,
  };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  findOffer(message).then(
    (offer) => sendResponse({ offer }),
    (error) => sendResponse({ error: String(error) }),
  );
  return true; // keeps the channel open for the async response
});

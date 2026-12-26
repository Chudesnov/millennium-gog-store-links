const TEXTS = {
  en: { title: 'Buy {game}', drmFree: 'DRM-free', buy: 'Buy on GOG' },
  ru: { title: 'Купить {game}', drmFree: 'Без DRM', buy: 'Купить на GOG' },
  de: { title: '{game} kaufen', drmFree: 'DRM-frei', buy: 'Auf GOG kaufen' },
  pl: { title: 'Kup {game}', drmFree: 'Bez DRM', buy: 'Kup na GOG' },
  fr: { title: 'Acheter {game}', drmFree: 'Sans DRM', buy: 'Acheter sur GOG' },
  es: { title: 'Comprar {game}', drmFree: 'Sin DRM', buy: 'Comprar en GOG' },
  zh: { title: '购买 {game}', drmFree: '无 DRM', buy: '在 GOG 购买' },
};

function element(tag, className, ...children) {
  const el = document.createElement(tag);
  el.className = className;
  el.append(...children);
  return el;
}

function createCard({ title, url, currency, basePrice, finalPrice }) {
  const pageLang = document.documentElement.lang.slice(0, 2);
  const lang = pageLang in TEXTS ? pageLang : 'en';
  const text = TEXTS[lang];
  const { format } = new Intl.NumberFormat(lang, { style: 'currency', currency });

  const bar = element('div', 'gog-card-bar');
  if (finalPrice < basePrice) {
    bar.append(
      element('span', 'gog-card-discount', `-${Math.round((1 - finalPrice / basePrice) * 100)}%`),
      element('s', 'gog-card-base-price', format(basePrice)),
    );
  }
  const link = element('a', 'gog-card-link', text.buy);
  link.href = url.replace('/en/', `/${lang}/`);
  // Inside the Steam client, open the link in the system browser.
  if (navigator.userAgent.includes('Valve Steam')) link.href = `steam://openurl_external/${link.href}`;
  bar.append(element('span', 'gog-card-price', format(finalPrice)), link);

  const flag = element('div', 'gog-card-flag', text.drmFree);
  const card = element('div', 'gog-card', flag, text.title.replace('{game}', () => title), bar);
  card.lang = lang;
  return card;
}

async function main() {
  const purchaseArea = document.querySelector('#game_area_purchase');
  if (!purchaseArea) return;
  const appId = location.pathname.split('/')[2];
  const config = document.querySelector('#application_config');
  const countryCode = JSON.parse(config.dataset.config).COUNTRY;

  const { offer, error } = await chrome.runtime.sendMessage({ appId, countryCode });
  if (error) throw error;
  if (offer) purchaseArea.prepend(createCard(offer));
}

main().catch((error) => console.error('DRM-free on GOG:', error));

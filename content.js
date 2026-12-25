const TEXTS = {
  en: { buy: 'Buy {game} DRM-free on GOG', open: 'Open on GOG' },
  ru: { buy: 'Купить {game} на GOG без DRM', open: 'Открыть на GOG' },
  de: { buy: '{game} DRM-frei auf GOG kaufen', open: 'Auf GOG öffnen' },
  pl: { buy: 'Kup {game} bez DRM na GOG', open: 'Otwórz na GOG' },
  fr: { buy: 'Acheter {game} sans DRM sur GOG', open: 'Ouvrir sur GOG' },
  es: { buy: 'Comprar {game} sin DRM en GOG', open: 'Abrir en GOG' },
  zh: { buy: '在 GOG 购买无 DRM 的 {game}', open: '在 GOG 打开' },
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
  const { format } = new Intl.NumberFormat(lang, { style: 'currency', currency });

  const bar = element('div', 'gog-card-bar');
  if (finalPrice < basePrice) {
    bar.append(
      element('span', 'gog-card-discount', `-${Math.round((1 - finalPrice / basePrice) * 100)}%`),
      element('s', 'gog-card-base-price', format(basePrice)),
    );
  }
  const link = element('a', 'gog-card-link', TEXTS[lang].open);
  link.href = url.replace('/en/', `/${lang}/`);
  // Inside the Steam client, open the link in the system browser.
  if (navigator.userAgent.includes('Valve Steam')) link.href = `steam://openurl_external/${link.href}`;
  bar.append(element('span', 'gog-card-price', format(finalPrice)), link);

  const card = element('div', 'gog-card', TEXTS[lang].buy.replace('{game}', () => title), bar);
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

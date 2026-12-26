# DRM-free on GOG for Steam

A browser extension for Chrome and Firefox. If a game is also sold on GOG, its Steam store page gets a card with the GOG price, discount and link.

![Card on a Steam store page](screenshot.png)

The card uses the store page's language (English, Russian, German, Polish, French, Spanish, Chinese; otherwise English) and country.

## Install locally

Clone or download this repository first.

- **Chrome 121+**: open `chrome://extensions`, turn on Developer mode, click "Load unpacked" and select the folder.
- **Firefox 140+**: open `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on" and select `manifest.json`. It stays until Firefox restarts.
- **Steam client** (not tested yet): install [Millennium](https://steambrew.app) and the [Extendium](https://github.com/BossSloth/Extendium) plugin. In Extendium's extensions manager, click "Advanced extension management", turn on Developer mode, click "Load unpacked" and select the folder.
- **iPhone, iPad and other userscript managers**: install [Userscripts](https://apps.apple.com/app/userscripts/id1463298887), turn it on in Settings → Safari → Extensions and allow it on `steampowered.com` and `gog.com`. Open [the script](https://raw.githubusercontent.com/Chudesnov/steam-alt-store-links/main/userscript/steam-alt-store-links.user.js) in Safari and install it from the Userscripts menu.

## How it works

`content.js` reads the app ID and country from the Steam page. `background.js` finds the game in GOG's public but undocumented APIs. If GOG doesn't sell the game, there is no card; errors go to the page's console.

`userscript/build.mjs` joins the same files into a userscript. Run `node userscript/build.mjs` after changing them and commit the result.

Some games are missed when GOG sells them under another name, such as BioShock (BioShock Remastered).

## Privacy

For each game page you open, the game's ID, its title and your store country are sent to GOG, without cookies. Nothing is stored or sent anywhere else.

## About

Written with the help of AI (Claude). Not affiliated with Valve or GOG.

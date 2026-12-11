# Flashlight Index: flashlight comparison tool

> Free flashlight comparison tool by TheFilip: 700+ lights from Convoy, Emisar, Sofirn, Wurkkos, Fenix, Nitecore and more, filtered by lumens, throw, LED, battery and price.

Page: https://light.thefilip.com/flashlights/ · Made by TheFilip (https://thefilip.com)

The Flashlight Index lists every light on the official Emisar, Noctigon, Convoy, FireflyLite, Wurkkos, Sofirn and Lumintop stores, the current ranges of Fenix, Nitecore, Acebeam, Olight, Armytek, Weltool, Rovyvon, ThruNite, Skilhunt, Manker, Reylight and Loop Gear, and everything on Zak's Arbitrary List (https://zakreviews.com/arbitrary-list.html).

For each light: brand, model and variant, type and form (EDC, headlamp, tactical, thrower, keychain, searchlight, LEP, dive light…), lumens, throw in metres, the LED options and tints with their prices, battery (size, cells, whether one is included or built in), charging, size, weight, firmware (e.g. Anduril), and the store link. Prices are in USD.

The page has filters for all of these, a search box (`?q=`, e.g. https://light.thefilip.com/flashlights/?q=D4V2) and sorting by price, lumens or throw.

## Data

- All lights as JSON: https://light.thefilip.com/flashlights/lights.clean.json
- API: https://light.thefilip.com/api/flashlights (filters: q, brand, type, form, battery, led, max_price, min_lumens, min_throw, anduril, sort=price|lumens|throw), one light at /api/flashlights/{slug}, e.g. /api/flashlights/convoy-s21e.

## Sources

Specs come from each maker's store page, tidied into one format. Hank (Emisar/Noctigon) and Convoy prices exclude batteries; Wurkkos, Sofirn and Lumintop usually include one. Hank throw is computed from published candela (2 × √cd). Skilhunt, Acebeam, Manker, Weltool, Armytek and Reylight prices are Killzone's (US dealer); Zebralight and Eagletac prices come from Zak's list; nitecore.com lists no prices. Always confirm options on the store page before ordering.

Related: [Emitter Index](https://light.thefilip.com/leds/) · [Help me choose](https://light.thefilip.com/recommend/) · [Source and data](https://github.com/TheFilipcom4607/leds-flashlights)

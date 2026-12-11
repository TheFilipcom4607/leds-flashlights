# Emitter Index: flashlight LED emitter comparison

> Free flashlight LED emitter comparison by TheFilip: lumens, candela, CRI and tint for 140+ LEDs (519A, SST-40, SFT-40, XHP70) and the lights that use each.

Page: https://light.thefilip.com/leds/ · Made by TheFilip (https://thefilip.com)

The Emitter Index lists the emitters used in enthusiast flashlights, from Nichia, Cree, Luminus, Samsung, Osram, Lumileds, Seoul Viosys, Yuji and other makers, and which lights ship with each.

For each LED: the maker, kind (white, colour, UV, IR), footprint (e.g. 3535, 5050) and voltage, output in lumens, a candela estimate for a typical 35–40 mm reflector, CRI and colour temperatures (and whether it has R9080 high-CRI or "rosy" bins), whether it is domed or dedomed, what kind of light it is best for (EDC, thrower, headlamp, colour-critical work, lumen monster…), notes, and where the numbers come from. The lights that sell it, with prices, come from the Flashlight Index.

The page has filters for all of these, a search box (`?q=`, e.g. https://light.thefilip.com/leds/?q=519A), sorting, and a beam map of output against candela: up and left is throwier, down and right floodier.

## Data

- All LEDs as JSON: https://light.thefilip.com/leds/emitters.json
- API: https://light.thefilip.com/api/leds (filters: q, kind, maker, footprint, voltage, use, min_cri, sort=lumens|cri|throw), one LED at /api/leds/{name}, its lights at /api/leds/{name}/lights.

## Sources

Figures are approximate. They come from manufacturer datasheets where available, otherwise from vendor listings or enthusiast tests, and each emitter is labelled with where its numbers come from. Candela is a rough ranking (±50% with reflector, driver and bin). Always check the maker's datasheet or store before buying.

Related: [Flashlight Index](https://light.thefilip.com/flashlights/) · [Help me choose](https://light.thefilip.com/recommend/) · [Source and data](https://github.com/TheFilipcom4607/leds-flashlights)

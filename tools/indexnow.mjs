// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver) to recrawl
// the site's pages, so a deploy reaches them within hours rather than whenever
// they next come round. ChatGPT's search leans on Bing's index. Google doesn't
// use IndexNow; it reads public/sitemap.xml.
//
//   node tools/indexnow.mjs             submit every page
//   node tools/indexnow.mjs --dry-run   print the URLs without submitting them
//
// Run it after a deploy. The key is public by design: engines check that
// https://light.thefilip.com/<key>.txt holds it.

const host = "light.thefilip.com";
const site = `https://${host}`;
const key = "d01f522c791ee15e222f6997a9b7211a";

const urlList = ["/leds/", "/flashlights/", "/recommend/", "/llms.txt"].map((path) => site + path);

if (process.argv.includes("--dry-run")) {
  console.log(`Would submit ${urlList.length} URL(s):\n${urlList.join("\n")}`);
  process.exit(0);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`IndexNow ${response.status} for ${urlList.length} URL(s):\n${urlList.join("\n")}`);
// 200 is accepted, 202 is accepted while the key is still being checked.
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}

/**
 * Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver) that pages changed, so they
 * recrawl them within hours. Bing's index also feeds ChatGPT search and Copilot.
 * The key file public/bd45f9b41649ca35b7baa07d1512d526.txt proves we own the site; it must be live before this works.
 *
 *   node scripts/indexnow.mjs                    → every URL in the live sitemap
 *   node scripts/indexnow.mjs /rezervare /en/book → only these paths
 */
const HOST = 'lumenza.ro'
const KEY = 'bd45f9b41649ca35b7baa07d1512d526'

const paths = process.argv.slice(2)
const urls = paths.length
  ? paths.map((p) => new URL(p, `https://${HOST}`).href)
  : [...(await (await fetch(`https://${HOST}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
})
console.log(`${res.status} ${res.statusText}: submitted ${urls.length} URLs`)
if (!res.ok) console.log(await res.text())

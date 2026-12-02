// One-time script: downloads a Pixabay photo for products prod_17 to prod_32.
// Run from the project root:  node --env-file=.env.local scripts/download-product-images.mjs
// The API key is read from PIXABAY_API_KEY and is never printed or written to disk.
import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'

const API_KEY = process.env.PIXABAY_API_KEY
if (!API_KEY) {
    console.error('PIXABAY_API_KEY is not set. Run with: node --env-file=.env.local scripts/download-product-images.mjs')
    process.exit(1)
}

const ASSETS_DIR = path.join(process.cwd(), 'assets')

// [number, product name, short search query, regex for the photo's top 3 tags, optional regex for any tag]
// The tag checks stop loose matches (e.g. a child photo for "security camera", or a desk scene for "mouse").
const PRODUCTS = [
    [17, '1080p Indoor Security Camera', 'security camera', /surveillance|security|cctv/],
    [18, 'Active Stylus Pen', 'stylus pen', /stylus|tablet/, /stylus/],
    [19, 'Robot Vacuum Cleaner', 'robot vacuum cleaner', /robot vacuum|vacuum cleaner/, /robot/],
    // Pixabay has almost no soundbar photos, so this one uses a hi-fi speaker
    [20, 'Home Theater Soundbar', 'speaker', /soundbar|speaker/, /hi-fi|sound|music/],
    [21, 'Portable Bluetooth Speaker', 'bluetooth speaker', /speaker/, /bluetooth|wireless/],
    [22, 'Noise Cancelling Headphones', 'headphones', /headphone/],
    [23, 'Studio Monitor Headphones', 'studio headphones', /headphone/],
    [24, 'Fitness Smart Watch', 'fitness tracker', /fitness tracker|smartwatch|smart watch/],
    [25, 'Classic Smart Watch', 'smartwatch', /smartwatch|smart watch/],
    [26, 'Sport Watch Black', 'sport watch', /watch/, /sport/],
    [27, 'True Wireless Earbuds Pro', 'wireless earbuds', /earbud|airpod|earphone/],
    [28, 'Sport Wireless Earbuds', 'earphones', /earphone|earbud|airpod/],
    [29, 'Wireless Ergonomic Mouse', 'wireless mouse', /mouse/, /wireless|computer/],
    [30, 'Pro Gaming Mouse', 'gaming mouse', /mouse/, /gaming|game|gamer|rgb/],
    [31, 'Minimalist Desk Lamp', 'desk lamp', /lamp/],
    [32, 'Ambient Bedside Lamp', 'bedside lamp', /lamp/],
]

// Photos picked by hand after reviewing the results, where the search found
// a worse match (a single headset earpiece, a person wearing earphones)
const PINNED = {
    27: 5598952, // pair of grey true wireless earbuds on a plain background
    28: 1766244, // single white wireless earbud on white
}

async function search(query, whiteOnly, id) {
    const params = new URLSearchParams({
        key: API_KEY,
        q: query,
        image_type: 'photo',
        safesearch: 'true',
        per_page: '100',
    })
    if (id) params.set('id', String(id))
    // colors=white favours plain, white-background shots
    if (whiteOnly) params.set('colors', 'white')
    const res = await fetch(`https://pixabay.com/api/?${params}`)
    // report the status only: the request URL contains the key
    if (!res.ok) throw new Error(`Pixabay search failed for "${query}": HTTP ${res.status}`)
    return (await res.json()).hits
}

// Short query first, white backgrounds before any photo; the photo's tags must
// match the product, and an image is never used twice
async function pickImage(num, name, query, mustTag, alsoTag, usedIds) {
    if (PINNED[num]) {
        const [hit] = await search('', false, PINNED[num])
        if (hit && !usedIds.has(hit.id)) return { hit, query: `pinned #${hit.id}`, whiteOnly: false }
    }
    const attempts = [[query, true], [query, false], [name, true], [name, false]]
    for (const [q, whiteOnly] of attempts) {
        const hit = (await search(q, whiteOnly)).find(h => {
            const tags = h.tags.toLowerCase()
            // the first 3 tags describe the main subject, so the product must be one of them
            const topTags = tags.split(',').slice(0, 3).join(',')
            return !usedIds.has(h.id) && mustTag.test(topTags) && (!alsoTag || alsoTag.test(tags))
        })
        if (hit) return { hit, query: q, whiteOnly }
    }
    return null
}

const usedIds = new Set()
const results = []

for (const [num, name, query, mustTag, alsoTag] of PRODUCTS) {
    const file = `product_img${num}.jpg`
    const dest = path.join(ASSETS_DIR, file)
    if (existsSync(dest)) {
        console.log(`skip  prod_${num}: ${file} already exists`)
        continue
    }

    const picked = await pickImage(num, name, query, mustTag, alsoTag, usedIds)
    if (!picked) {
        console.log(`FAIL  prod_${num}: no unused photo found for "${name}"`)
        continue
    }

    const { hit, whiteOnly } = picked
    usedIds.add(hit.id)

    // largeImageURL is up to 1280px wide, plenty for the product cards
    const res = await fetch(hit.largeImageURL)
    if (!res.ok) throw new Error(`Download failed for prod_${num}: HTTP ${res.status}`)
    await writeFile(dest, Buffer.from(await res.arrayBuffer()))

    results.push({ product: `prod_${num}`, name, file, pixabayId: hit.id, query: whiteOnly ? `${picked.query} (white)` : picked.query, tags: hit.tags, by: hit.user, page: hit.pageURL })
    console.log(`ok    prod_${num}: ${file} <- pixabay #${hit.id} by ${hit.user}`)
}

console.log(`\nDownloaded ${results.length} of ${PRODUCTS.length} images.`)
console.table(results.map(({ product, file, query, tags, page }) => ({ product, file, query, tags, page })))

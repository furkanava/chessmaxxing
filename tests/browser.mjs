import { DEFAULT_POSITION } from "chess.js"
import assert from "node:assert/strict"
import { chromium } from "playwright-core"
import { existsSync } from "node:fs"
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const browser=await chromium.launch(existsSync(chrome)?{executablePath:chrome}:{})
try {
const page=await browser.newPage({locale:"en-US",viewport:{width:1440,height:900},reducedMotion:'reduce'})
const errors=[]
page.on("pageerror", e=>{console.log(e.message);errors.push(e)})
page.setDefaultTimeout(3500)
await page.goto(new URL("../web/index.html",import.meta.url).href)
const btn = id=>page.locator('[data-do="'+id+'"]').first()
const click = async id=>btn(id).click()
const body = async()=>page.locator("body").innerText()
const progress=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('chessmaxxing-v1')))
assert.match(await body(),/30-day plan/)
for(let chapter=0;chapter<5;chapter++){
 if(chapter)await click('group-'+chapter)
 for(let i=chapter*6;i<chapter*6+6;i++){
  await click("day-"+i)
  const panel=await page.locator('#panel').innerText()
  assert.doesNotMatch(panel,/[ğşüöıİçĞŞÜÖÇ]|undefined/)
  assert.equal((await progress()).day,i)
 }
}
await click("next")
const before=await progress()
await click("language")
assert.match(await body(),/30 günlük plan/)
assert.deepEqual((await progress()).lesson,before.lesson)
await page.reload()
assert.equal(await page.locator("html").getAttribute("lang"),'tr')
await click('language')
for(const id of ['help','guide','nav-review','nav-archive','nav-play','new','import']){
 await click(id)
 const english=await body()
 assert.doesNotMatch(english,/[ğşüöıİçĞŞÜÖÇ]|undefined/)
 if(await page.locator('dialog[open]').count()) await page.keyboard.press('Escape')
}
await click('evaluate')
await page.waitForSelector('.engine')
await click('language')
assert.match(await body(),/Serbest oyun/)
await click('language')
await click('nav-learn')
for(const width of [1440,1140,990,820,390,350]) {
 await page.setViewportSize({width,height:850})
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 assert.ok(overflow<=0,'Overflow at '+width)
}
// Upgrade a saved local game just before Fool's Mate. Verify the same mistake
// in coaching, in an interactive drill and in the persistent game archive.
await page.setViewportSize({width:1440,height:900})
await page.evaluate(base => {
  const match={base,opponent:"local",human:"w",moves:["f3","e5"]}
  localStorage.setItem("chessmaxxing-v1",JSON.stringify({language:"en",sound:false,match}))
},DEFAULT_POSITION)
await page.reload()
await click("nav-play")
const play = async lan => {
  await page.click('#s-'+lan.slice(0,2))
  await page.click('#s-'+lan.slice(2,4))
}
await play('g2g4')
await page.locator('.coachCard.danger').waitFor({timeout:15000})
assert.match(await body(),/Qh4#/)
const mistake=(await progress()).mistakes.find(e=>e.wrong==='g2g4')
assert.ok(mistake && !mistake.solvedAt)
await click('language')
assert.match(await body(),/Vh4#/)
await click('language')
await click('stage-1')
assert.match(await body(),/Opponent’s reply/)
await click('nav-review')
assert.match(await body(),/What would you play/)
await play(mistake.answer)
assert.match(await body(),/Correct move/)
await page.reload()
assert.ok((await progress()).mistakes.find(e=>e.wrong==='g2g4').solvedAt)
await click('nav-archive')
await page.locator('.errorChip').filter({hasText:'g4'}).first().click()
assert.match(await page.locator('.issueCard').innerText(),/Qh4#/)
await click('language')
assert.match(await page.locator('.issueCard').innerText(),/mat tehlikesi/i)
await click('language')
await click('why')
assert.match(await body(),/Qh4#/)
assert.doesNotMatch(await body(),/[ğşüöıİçĞŞÜÖÇ]|undefined/)
assert.deepEqual(errors,[])
console.log("30 lessons, internationalization, reload, review, history, engine and layout passed")
} finally {await browser.close()}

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
assert.deepEqual(errors,[])
console.log("30 lessons, internationalization, reload, review, history, engine and layout passed")
} finally {await browser.close()}

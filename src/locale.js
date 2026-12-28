let EN = false
const L = (turkish, english) => EN ? english : turkish
const lang = () => EN ? 'en' : 'tr'
function applyLanguage(code) {
  EN = code === 'en'
  document.documentElement.lang = lang()
  pieces = getPieces()
  modes = getModes()
  phases = getPhases()
  opponents = getOpponents()
  course = EN ? englishCourse(turkishCourse) : turkishCourse
  chapters = EN ? englishChapters : turkishChapters
  for (const [selector,tr,en] of [
    ['.mobile','Ders menüsü','Lesson menu'], ['nav','Çalışma modu','Study mode'],
    ['#shade','Menüyü kapat','Close menu'], ['#syllabus','Ders programı','Course outline'],
    ['#arena','Satranç tahtası','Chessboard'], ['#board','Satranç tahtası','Chessboard'],
    ['#panel','Ders ve oyun kontrolleri','Study and game controls']
  ]) document.querySelector(selector).setAttribute('aria-label',L(tr,en))
}
function languageControl() {
  const label = L('Switch to English','Türkçeye geç')
  return `<button class="tool language" type="button" data-do="language" aria-label="${label}" title="${label}">${L('EN','TR')}</button>`
}
function toggleLanguage() {
  applyLanguage(L("en","tr"))
  saved.language = lang()
  save()
  feedback = ""
  if (drill) drill.feedback = ""
  analysis = null
  if (!drill && (mode === 'learn' || mode === 'review')) {
    const translated = compile(course[day],part>=2)
    seq.steps.forEach((s,i) => {
      s.note = s.alternate ? L("Farklı bir yoldan matı buldun.","You found another checkmate.") : translated.steps[i]?.note || ""
    })
  }
  header()
  if (mode === 'archive') archiveList()
  else if (mode !== 'play') syllabus()
  draw(false)
}

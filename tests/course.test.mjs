import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Chess, DEFAULT_POSITION } from 'chess.js'

// Execute the same sources and ordering used in build.mjs without the browser shell.
const source = ['locale','chess','archive','course','english','coach','coach-en','review']
  .map(file => readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8')).join('\n;\n')
const { tr, en, compile, assess, archiveText, saveCheck, recordMistake, reviewMoves, setEnglish } =
  Function('Chess','DEFAULT_POSITION', source + `
    return { tr:turkishCourse, en:englishCourse(turkishCourse), compile,
      assess, archiveText, saveCheck, recordMistake, reviewMoves,
      setEnglish(value) { EN=value; pieces=getPieces() } }
  `)(Chess, DEFAULT_POSITION)

test('All 30 lessons and tests have matching legal lines and highlights', () => {
  assert.equal(tr.length,30)
  assert.equal(en.length,30)
  for (const [i,day] of en.entries()) {
    for (const key of ['title','intro','aim','question','takeaway','homework']) {
      assert.ok(day[key]?.trim())
      assert.notEqual(day[key],tr[i][key])
    }
    for (const quiz of [false,true]) {
      const a = compile(day,quiz), b = compile(tr[i],quiz)
      assert.equal(a.base,b.base)
      assert.equal(a.steps.length,b.steps.length)
      for (const [j,step] of a.steps.entries()) {
        assert.equal(step.move.after,b.steps[j].move.after)
        assert.deepEqual(step.marks,b.steps[j].marks)
        if (!quiz) assert.ok(step.note && step.note !== b.steps[j].note)
      }
    }
  }
})
test('Both final queen sacrifices lead to checkmate', () => {
  for (const quiz of [false,true]) {
    const {steps} = compile(en[29],quiz)
    assert.ok(new Chess(steps.at(-1).move.after).isCheckmate())
    if (!quiz) assert.deepEqual(steps.slice(-3).map(s=>s.move.san),['Qb8+','Nxb8','Rd8#'])
  }
})
test('Archive coach can switch languages while preserving saved positions', () => {
  const game = new Chess()
  game.move('f3')
  game.move('e5')
  const played = game.move('g4')
  setEnglish(true)
  const report = assess(played,{best:'e2e3',score:{type:'cp',value:-55}},
    {best:'d8h4',score:{type:'mate',value:1}})
  assert.ok(report.mistake)
  const match = {base:DEFAULT_POSITION, moves:game.history(), errors:[], checked:{}}
  saveCheck(match,2,played.before,'g4',report)
  const stored = JSON.parse(JSON.stringify(match.errors[0]))
  const english = archiveText(stored)
  assert.match(english.title,/Mate in one/)
  assert.match(english.reason,/Qh4#/)
  assert.match(english.advice,/e3/)
  const drill = reviewMoves(recordMistake([],report))
  assert.equal(drill.wrong.san,'g4')
  assert.equal(drill.answer.san,'e3')
  setEnglish(false)
  assert.match(archiveText(stored).title,/mat tehlikesi/)
  assert.deepEqual(stored,match.errors[0])
})

import fs from "node:fs"
import {build} from "esbuild"

fs.mkdirSync('web/vendor', {recursive:true})
const wasm = fs.readFileSync('node_modules/stockfish.js/stockfish.wasm').toString('base64')
const engine = fs.readFileSync('node_modules/stockfish.js/stockfish.wasm.js','utf8')
const offline = engine.replace('var key,moduleOverrides',`Module.wasmBinary=Uint8Array.from(atob("${wasm}"),c=>c.charCodeAt(0));var key,moduleOverrides`)
if(offline===engine) throw Error('Unexpected Stockfish loader')
fs.writeFileSync('web/vendor/stockfish-worker.js','window.sfWorker='+JSON.stringify(offline)+';')
fs.copyFileSync('node_modules/stockfish.js/Copying.txt','web/vendor/Stockfish-GPL.txt')
fs.copyFileSync('node_modules/chess.js/LICENSE','web/vendor/chess-js-LICENSE.txt')

// Build a single local entry point so the browser and WKWebView work offline.
const modules = ['locale','chess','archive','course','english','art','board','engine','coach','coach-en','review','app']
const contents = 'import {Chess,DEFAULT_POSITION} from "chess.js";\n' +
  modules.map(name=>'// '+name+'\n'+fs.readFileSync('src/'+name+'.js','utf8')).join('\n;\n')
await build({stdin:{contents,resolveDir:process.cwd(),sourcefile:"chessmaxxing.js"},bundle:true,format:"iife",target:"safari16",outfile:"web/app.js"})

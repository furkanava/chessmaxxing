// Recreate the coach's English explanation from the saved legal moves.
// Older archives contain Turkish prose but retain all the necessary positions.
function explainEnglish(move) {
  const { from, to, piece, captured, promotion } = move
  const board = new Chess(move.after)
  const unit = englishName(piece)
  if (mates(move)) return mateEnglish(move)
  if (promotion) return `Promote on ${to} to a ${englishName(promotion)}. Look for new threats from that square.`
  if (move.san.startsWith("O")) return "Castling takes your king out of the center and brings a rook into play."
  if (move.isEnPassant()) return "Capture en passant now. The right to take the pawn that just moved two squares expires after this turn."
  if (captured) {
    const reply = checking(move) ? "The check limits the replies." : !guardedAfter(move) ? "The other side cannot recapture immediately." : "Count the material left after the recapture."
    return `Take the ${englishName(captured)} on ${to}. ${reply}`
  }
  const target = targets2(move)[0]
  if (new Chess(move.before).isCheck()) return piece === 'k' ? `Move to ${to} to escape the check.` : `Block the check on ${to} and keep your king safe.`
  if (checking(move)) return target && cost[target.type]>=3
    ? `Check and attack the ${englishName(target.type)} on ${target.square}. Your opponent must deal with the check first.`
    : `Check from ${to}. Your opponent has ${board.moves().length} legal replies. Work out the strongest one.`
  if (target && cost[target.type]>=3) return `From ${to} your ${unit} attacks the ${englishName(target.type)} on ${target.square}. How can your opponent save it?`
  const center = ["d4","e4","d5","e5"].filter(s=>board.attackers(s,move.color).includes(to))
  if (center.length) return `Your ${unit} on ${to} controls ${center.join(" and ")} in the center.`
  if (target) return `Your ${unit} attacks ${target.square} from ${to}. Count how many defenders can recapture there.`
  if (piece === 'k') return `On ${to} your king controls the adjacent squares. Check the opposing king’s approach.`
  const defender = board.board().flat().find(p => p && p.color===move.color && p.type!=='k' && board.isAttacked(p.square,other(move.color)) && board.attackers(p.square,move.color).includes(to))
  if (defender) return `The ${unit} on ${to} defends your ${englishName(defender.type)} on ${defender.square}. Calculate the recapture.`
  return `Move the ${unit} from ${from} to ${to}. Follow the suggested line to see what changes after the reply.`
}
const englishName = type => ({n:"knight",b:"bishop",q:"queen",r:"rook",k:"king",p:"pawn"})[type]
function mateEnglish(m) {
  const {attacker, sq} = matePath(m)
  const piece = new Chess(m.after).get(attacker)
  return `The ${englishName(piece.type)} on ${attacker} checks the king on ${sq}. There is no safe escape, capture or block.`
}
function englishThreat(m, line) {
  if (!m) return "The game ends here."
  if (mates(m)) return mateEnglish(m)
  if (m.isEnPassant()) return "Your opponent can take the pawn en passant immediately after your two-square advance."
  if (m.promotion) return `The opposing pawn promotes to a ${englishName(m.promotion)} on ${m.to}.`
  if (m.captured) {
    const next=line[1]
    const response=next?.to===m.to && next.captured ? `Compare the exchange after ${next.san}.` : !guardedAfter(m) ? "You cannot recapture immediately." : "Which recapture is best?"
    return `The ${englishName(m.piece)} from ${m.from} takes your ${englishName(m.captured)} on ${m.to}. ${response}`
  }
  const target=targets2(m)[0]
  if (checking(m)) return `You must answer the check from ${m.to}.` + (target ? ` Your ${englishName(target.type)} on ${target.square} is under attack too.` : "")
  return target ? `The ${englishName(m.piece)} on ${m.to} targets your ${englishName(target.type)} on ${target.square}.` : `Follow ${m.san} on the board. Which of your pieces now has to defend?`
}
function localizedReport(report) {
  if (!EN || !report) return report
  const {played, danger, solution, same, mistake, demonstration} = report
  const best=solution[0], threat=danger[0]
  let title="A playable move", reason="No major loss showed up in this short analysis. Compare the two plans."
  if (mates(played)) {
    title="Checkmate"
    reason=mateEnglish(played)
  } else if (same) {
    title="Strong move"
    reason="You found the engine’s first choice. What reply would you expect?"
  } else if (mates(threat)) {
    title="Mate in one threatened"
    const {attacker,sq}=matePath(threat)
    const ray=lineSquares(attacker,sq)
    const support=new Chess(threat.after).attackers(attacker,threat.color)[0]
    reason=ray.includes(played.from)
      ? `Leaving ${played.from} opened the ${attacker}–${sq} line to your king. That lets your opponent play ${threat.san}.`
      : `${played.san} allows ${threat.san}.` + (support ? ` The piece on ${support} guards ${attacker}.` : " Check every line to your king before you move.")
  } else if (mates(best)) {
    title="Missed checkmate"
    reason=`${best.san} ends the game immediately. Look for every forcing check before settling on a move.`
  } else if (report.title==="Mat tehlikesi" || report.title==="Mat fırsatını kaçırdın") {
    const dangerFirst=report.title==="Mat tehlikesi"
    title=dangerFirst?"Forced mate threatened":"Missed a forced mate"
    reason=dangerFirst?`Your opponent can force mate starting with ${threat?.san}. Look for the first check.`:`You could force mate starting with ${best.san}. Trace the checks and escape squares.`
  } else if (mistake && threat?.captured && !guardedAfter(threat)) {
    title="Undefended " + englishName(threat.captured)
    reason=`After ${played.san}, the ${englishName(threat.captured)} can be taken with ${threat.san}. Count the defenders of ${threat.to} before moving.`
  } else if (mistake && best?.captured && !guardedAfter(best)) {
    title="Missed capture"
    reason=`You could have taken the ${englishName(best.captured)} on ${best.to} without an immediate recapture.`
  } else if (mistake) {
    title=threat?.captured?"Recalculate the exchange":checking(threat)?"You missed a check":"A stronger continuation"
    reason=threat?`After ${played.san}, your opponent can play ${threat.san}. Compare that reply with the line after ${best.san}.`:`Your move ends the game. Try ${best.san} to keep the advantage.`
  }
  let advice=explainEnglish(best)
  if (demonstration && solution[2]) advice+=` After ${solution[1].san}, you can answer with ${solution[2].san}.`
  else if (threat && !mates(best) && !legal(new Chess(best.after),threat.lan)) advice+=` This rules out the immediate reply ${threat.san}.`
  return {...report,title,reason,advice,consequence:englishThreat(threat,danger)}
}
function archiveText(error) {
  return EN ? localizedReport(expandError(error)) : error
}

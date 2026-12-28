// Each lesson uses the same positions, legal moves and highlighted squares
// in both languages. One explanation per ply, followed by the test and recap.
const englishChapters = ["Opening principles","Tactical patterns","Calculation and defense","Endgames","Strategy and planning"]
const englishLessons = [
[
"Control the center",
"The four central squares are d4, e4, d5 and e5. A piece that controls the center can usually reach either wing in fewer moves.",
"Claim space with a pawn, develop two pieces and castle.",
[
"Push the king’s pawn two squares. From e4 it attacks d5 and f5 and opens a diagonal for your f1 bishop.",
"Black claims a share of the center. The e5 pawn controls d4. Can you attack it while developing?",
"Bring the knight to f3. It attacks e5 and guards d4. Look for moves that do two jobs at once.",
"Black develops a knight to defend e5. Taking that pawn now would cost you a knight.",
"The bishop points straight at f7. For now, the king is the only black piece defending that pawn.",
"Black has the same idea against f2. After every reply, check which of your pieces has become a target.",
"Move the king from e1 to g1. The rook follows to f1 automatically. With your king safe, you can prepare c3 and d3."
],
"Play Black. Answer in the center with your d-pawn, then develop your kingside knight.",
"The d5 pawn and f6 knight both control e4. You can influence a square without occupying it.",
"Play one slow game. Count how many knights and bishops you developed in the first eight moves. When did you castle?"
],
[
"Gain a tempo",
"A tempo is a move’s worth of time. When you attack an exposed queen by developing a piece, your opponent has to spend time moving it again.",
"Give every attack on the queen a second purpose.",
[
"Develop the b1 knight. It attacks the queen on d5 and controls e4.",
"The queen retreats to a5, lining up with your knight and king. Avoid chasing it with unnecessary pawn moves.",
"Use the d-pawn to take space and free the c1 bishop. Notice that the c3 knight is now pinned to your king.",
"Black develops and controls e4. Bring out a kingside piece of your own.",
"The knight protects d4 and clears g1 for castling. Now look for a good square for your bishop."
],
"Play Black. Defend e5 with a knight. When the bishop comes to c4, block the mate on f7 with a pawn, then meet the next threat.",
"The g-pawn attacks the queen and blocks the h5–f7 diagonal. When the queen tries again from f3, a knight can interrupt the attack.",
"Find a piece you moved twice in the first ten moves of a game. Was its second move necessary?"
],
[
"Get your king safe",
"In the Ruy Lopez, a bishop puts pressure on the knight defending e5. White can maintain that pressure and castle before the center opens.",
"Keep your bishop active and clear the way for castling.",
[
"Pinpoint the defender of e5. From b5 your bishop threatens to exchange the knight on c6.",
"Black asks your bishop to make a decision. Check how many retreat squares keep the pressure on c6.",
"Step back to a4. The bishop still targets c6 along the same diagonal.",
"The knight attacks e4. Before defending automatically, look at the activity castling gives your rook.",
"Castle short. Your king leaves the center, and your rook can soon contest the e-file."
],
"Black’s kingside knight and bishop have moved. Secure the king before opening the center.",
"Castling brings a rook into play and usually reduces the danger of opening a central file.",
"Replay a recent opening. Find the first turn on which you could legally castle. What would you gain by waiting?"
],
[
"The Italian Game",
"Both bishops are active. White can use the c-pawn to support a broad pawn center and challenge Black on d4.",
"Prepare d4 and keep a pawn in the center after the exchange.",
[
"The pawn on c3 supports d4. The price is that your b1 knight can no longer develop to c3.",
"The knight attacks e4. Your central break will give Black a threat to answer.",
"Push d4. The pawn attacks the bishop on c5 and the pawn on e5.",
"Black takes on d4. Which pawn can recapture and give you a pair of central pawns?",
"Recapture from c3. Your two central pawns now control four squares on the fifth rank.",
"The bishop checks along the b4–e1 diagonal. Can you block the check while developing?",
"Bring the bishop to d2. You answer the check, challenge the bishop and clear c1."
],
"In the Scotch Game your c-pawn is still on c2. Recapture in the center without bringing out your queen.",
"A pawn on c3 changes how you recapture on d4. Calculate the exchange before you start it.",
"Set up the Italian Game twice. Play c3 first in one line and d4 immediately in the other. Compare the recaptures."
],
[
"A solid reply to e4",
"The Caro-Kann prepares a supported pawn on d5. Black accepts a little less space in exchange for a reliable structure.",
"Challenge e4 and develop the light-squared bishop before playing e6.",
[
"Play c6. A pawn on d5 will have support from the side.",
"White claims space with two pawns. Decide which one your planned break will attack.",
"Strike at e4 with d5. If White exchanges, your c-pawn can recapture.",
"White advances and gains space. Your c8 bishop still has a way out.",
"Bring the bishop to f5 while the e-pawn is still on e7.",
"White develops and reinforces the center. Look at the base of the white pawn chain.",
"Play e6 to support d5. Your light-squared bishop is already outside the chain."
],
"White has taken your d-pawn. Put another pawn in the center without bringing your queen out early.",
"Preparing d5 with c6 lets Black meet an exchange with a pawn. In the Advance Variation the bishop can develop before e6.",
"Play the first five moves against both the advance and the exchange. Say where your c8 bishop belongs."
],
[
"The Queen’s Gambit",
"White offers a wing pawn to draw Black away from d5. Declining the offer lets Black hold the center and develop.",
"Support d5, break the pin and castle.",
[
"Support d5 with e6. Your dark-squared bishop gains a diagonal, but your c8 bishop needs a future plan.",
"White adds a knight to the attack on d5. Count the pieces that can defend that square.",
"Develop to f6. The knight reinforces d5 and controls e4.",
"The bishop on g5 pins your knight to the queen. Which developing move breaks the pin?",
"Place your bishop on e7. Your queen is sheltered and you can castle next.",
"White reinforces d4 and clears the f1 bishop’s path.",
"Castle short. You can now look for a way to challenge the center with c5."
],
"White has captured on d5. Recapture with a pawn to keep a central foothold and free your c8 bishop.",
"Recapturing with the e-pawn changes the structure and opens a diagonal. Consider which pieces benefit after every trade.",
"From the starting position, play the Queen’s Gambit Declined to castling. Identify Black’s least active piece."
],
[
"The knight fork",
"A knight can attack valuable pieces in different directions. If one is the king, the opponent must answer the check first.",
"Find a square that attacks the king and queen at the same time.",
[
"Jump to d6 with check. Trace the two L-shaped paths to e8 and b7.",
"The king steps aside. Check whether the queen is still under attack.",
"Take the queen on b7 with another check. The fork has won material."
],
"Use Black’s knight to fork the king and queen. Take the queen after the king moves.",
"Look for a shared knight destination near two valuable targets. Check whether the knight can be captured there.",
"Pick two squares of the same color. Find every square from which a knight attacks both."
],
[
"Use a pin",
"A piece pinned to its king cannot move off the line of attack. A protected attacker can exploit that restriction.",
"Pin the queen with a bishop that a pawn protects.",
[
"From b5 your bishop looks through the queen toward e8. The a4 pawn guards the bishop.",
"The queen takes the bishop. Before moving, trace the a-pawn’s capture.",
"Recapture on b5. You traded a bishop for the queen."
],
"As Black, pin the queen to the king from a protected square. Recapture if the queen takes your bishop.",
"The pin restricts the queen. The pawn behind the bishop makes the tactic work.",
"Move the supporting pawn away and replay the pin. Which reply becomes safe?"
],
[
"Win with a skewer",
"In a skewer the more valuable target stands in front. When the king moves out of check, the piece behind it is exposed.",
"Line up the king and queen on the same file.",
[
"Bring the rook to e1. The king on e6 is in check, with the queen on e8 behind it.",
"The king moves off the e-file. Look through the square it just vacated.",
"Take the queen on e8. A forcing check opened the entire file."
],
"Give check with Black’s rook. When the king steps aside, take the queen along the newly opened file.",
"In a pin the front piece wants to stay. In a skewer it has to move. In both cases, follow the line beyond the first target.",
"Find a skewer on a diagonal with a bishop. Which target has to stand closer to the bishop?"
],
[
"Discovered check",
"Moving one piece can uncover a check from another. The moving piece is free to attack a second target.",
"Uncover the rook and use the moving piece to attack the queen.",
[
"Move the knight to d6. The rook checks along the e-file while the knight attacks c8.",
"Black answers the check. Follow the knight’s attack before choosing another move.",
"Take the queen on c8. The checking piece and the capturing piece did different jobs."
],
"Move your bishop to the second rank on the c-file. Uncover check, attack the queen and capture it after the king moves.",
"When one piece masks a long-range attack, consider every threat that piece could create by moving away.",
"Find a rook and knight on the same file as the enemy king. List the knight’s forcing moves."
],
[
"Remove the defender",
"Before taking a valuable piece, ask who would recapture. Sometimes the strongest move attacks the defender first.",
"Remove the knight guarding the queen and force a reply.",
[
"The bishop takes the knight on c6 with check. Black must deal with the threat to the king.",
"The d-pawn recaptures. Count the defenders of e7 again.",
"The rook takes the queen. The knight that protected it is gone."
],
"Use Black’s bishop to remove the defender on c3. After the recapture, use the e-file.",
"A forcing move can change a losing exchange into a winning one. Recount the defenders after each capture.",
"Choose a defended piece from one of your games. Find a check or capture that removes its protection."
],
[
"Back-rank mate",
"Three friendly pawns can become a wall in front of a castled king. Two rooks on an open file can overwhelm the last defender.",
"Use one rook to draw the defense onto the mating square.",
[
"Send the leading rook to e8 with check. The three pawns deny the king an escape.",
"The defending rook captures. The e-file is clear for your other rook.",
"Recapture on e8. The king has no safe square and Black cannot block."
],
"Black has doubled rooks on the d-file. Sacrifice the first rook and deliver mate in two.",
"A back-rank attack works when the king has no flight square and the attacker controls the entry file.",
"In your next game, check both back ranks before trading rooks. Which king needs an escape square?"
],
[
"Read the threat",
"A pawn move can leave a permanent gap near the king. After every move, trace the new lines your opponent can use.",
"Find the mating square exposed by the last two kingside pawn moves.",
["The queen reaches h4 with check. The diagonal through g3 and f2 is clear. White cannot block it or move the king."],
"You are White. Black attacked your queen, but your bishop protects a square where you can mate in one.",
"A threat against your queen can wait if you have checkmate. Examine all checks before retreating.",
"Play through both short mates. Which pawn move or developing move would have prevented each one?"
],
[
"Defend the king",
"When a line piece checks, consider three defenses. Move the king, take the attacker or block the line.",
"Interpose a protected knight to interrupt a rook check.",
[
"The knight on f1 cuts the rook’s path to g1. Your king protects the blocking square.",
"The rook captures with check. Check whether another black piece protects f1.",
"The king can safely take the rook. The position is now a draw with two bare kings."
],
"Black is in check. Block with the knight and recapture if the rook takes it.",
"A block is especially strong when the king can recapture. Always check the landing square for enemy attacks.",
"Set up a rook check. Find one legal example of each of the three defenses."
],
[
"Look two moves ahead",
"A temporary sacrifice can create a pawn fork. Calculate the reply before you decide the material is lost.",
"Draw the knight onto a square your d-pawn can attack.",
[
"Take e5. The c6 knight can recapture, but where will it land?",
"The knight now stands on e5 beside the bishop on c5. Both pieces are targets for one pawn.",
"Push d4 and fork the two pieces. Look for Black’s strongest way to return material.",
"The bishop takes your pawn to avoid a simple loss. Who can recapture on d4?",
"Take the bishop with your queen and attack e5. Compare the material before and after the sequence."
],
"Black to move. The queen attacks your knight on e5. Defend it with a central pawn.",
"Every capture changes the geometry of the board. A pawn fork can regain material after a temporary sacrifice.",
"Calculate the sequence up to the queen capture without moving the pieces. Then check your calculation on the board."
],
[
"Calculate a sacrifice",
"A queen can be worth giving up for a forced mate. Check every legal response to the first check before committing.",
"Force the defending rook onto the back rank where your rook can capture it.",
[
"Offer your queen on e8 with check. The enemy king is boxed in by its own pawns.",
"The rook takes the queen. Trace the open e-file to the back rank.",
"Your rook takes on e8 with mate. The queen bought a forced opening for the rook."
],
"Play Black. Send the queen in first, pull the defending rook away and finish with mate.",
"The sacrifice works because the defender has only one reply and the second check ends the game.",
"Replace one of the king’s pawns with an open flight square. Does the sacrifice still work?"
],
[
"Avoid stalemate",
"A king with no legal moves is only checkmated if it is in check. Restricting it too much can turn a win into a draw.",
"Find a protected queen move that gives check and covers every escape.",
["The queen on g7 checks the king, covers g8 and h7 and is protected by your king. The black king cannot capture it."],
"Mate with a queen move protected by your king. Watch out for the stalemate on b6.",
"Before your last move, ask whether the opposing king is actually in check. If it has no move and no check, the result is a draw.",
"Try the queen on b6 and then on b7. List the king’s legal moves and check status in both positions."
],
[
"Smothered mate",
"A knight can check through a wall of pieces. The trick is to make the enemy rook close the king’s last escape square.",
"Use a double check and a queen sacrifice to seal the corner.",
[
"Jump to f7 with check. The queen and knight are about to work together.",
"The king moves to g8. Look at the d5–g8 diagonal and the knight blocking it.",
"Moving to h6 uncovers the queen’s check and gives another check with the knight. Only a king move can answer both.",
"The king returns to the corner. Your knight still guards g8.",
"Give up the queen on g8. The king cannot capture it because of the knight.",
"The rook is forced onto g8. Every square around the king is now occupied by a friendly piece.",
"The knight returns to f7 with mate. None of the pieces surrounding the king can stop a knight check."
],
"Black’s knight on h3 protects g1. Sacrifice the queen and give mate with the knight.",
"Notice how the queen forces the rook onto the very square the king needs. The knight delivers the final check over that barrier.",
"Rebuild the last three moves from memory. Which piece keeps the king from taking the queen?"
],
[
"Mate with a queen",
"The queen can shrink the opposing king’s territory. Your own king must be close enough to support the final check.",
"Cut off a rank, leave a legal reply and bring the queen next to the king.",
[
"The queen controls the seventh rank. Black has a move on the back rank, so this is not stalemate.",
"The king steps to g8. Find a checking square your king protects.",
"The queen on g7 is protected by the king on f6. Black has no way to escape the check."
],
"Use Black’s queen to cut off the second rank. After the white king moves to b1, finish on the b-file.",
"Give the king room to make a legal move until you can deliver a protected check.",
"Move the exercise to a different corner. Win without giving a check until the final move."
],
[
"Mate with a rook",
"A rook creates a barrier along a rank or file. Your king must cover the escape squares that the rook cannot reach.",
"Box in the enemy king and bring your own king closer.",
[
"Move the rook to the seventh rank. The enemy king is restricted to the eighth.",
"The king reaches the corner. Keep the rook where it is and improve your king.",
"Bring the king to g6. It now covers f7, g7 and h7.",
"The enemy king returns to g8. The kings face each other with one rank between them.",
"Check along the eighth rank. Your king seals the seventh, so this is mate."
],
"With Black, cut off the second rank with the rook, approach with your king and mate along the first rank.",
"Wait for the kings to face each other before delivering the final rook check.",
"Try the same technique on a file instead of a rank. Keep the rook beyond the enemy king’s reach."
],
[
"Take the opposition",
"When two kings face each other with a square between them, the side to move may have to give way. A pawn can provide a useful waiting move.",
"Use the king to escort the pawn and secure the promotion square.",
[
"Step to d6 to create room for the pawn. Watch how the black king follows.",
"Black takes the opposition. You still have a pawn move in reserve.",
"Advance to e6. The pawn attacks d7 and f7, restricting the opposing king.",
"Black returns to e8, directly in front of the pawn.",
"Push to e7 under the protection of your king. The enemy king must leave the promotion square.",
"The king steps to f7. Protect e8 before trying to promote.",
"From d7 your king guards e8 as well as the pawn. Black cannot prevent promotion."
],
"Advance your b-pawn one square. When the king retreats to a7, use your king to guard the promotion square.",
"The king can control the next square from the side. Sometimes the pawn should move before the king.",
"Repeat the position with the other side to move. Compare the routes available to both kings."
],
[
"The square of the pawn",
"Imagine a square with the pawn and its promotion square at two corners. A king that can enter the square in time can catch an unsupported pawn.",
"Approach the promotion square on the shortest diagonal route.",
[
"Step toward d3. This brings your king inside the pawn’s shrinking square.",
"Black advances. Recalculate the distance to a1.",
"Step to c2. A diagonal move brings you closer along both axes.",
"The pawn reaches a3. You have one more step to control its destination.",
"From b1 your king controls a1 and a2. The unsupported pawn cannot escape."
],
"Move Black’s king diagonally toward h8. Stop the white h-pawn by covering its promotion square.",
"Count king moves and pawn moves to the same destination. Include a possible two-square first pawn move.",
"Place an unsupported pawn on the fourth rank. Try three king positions and predict whether the pawn can be caught."
],
[
"Back a passed pawn",
"A rook behind a passed pawn gains scope as the pawn advances. Even a promotion that gets captured can win material.",
"Push the passed pawn while keeping your rook behind it.",
[
"Advance the a-pawn. The rook on a1 protects it from behind.",
"The black king starts toward the queenside. Count how far it still has to go.",
"The pawn is one step away. The black rook can reach a8, but your rook still covers that square.",
"The king is too far away. Calculate the exchange after promotion.",
"Promote to a queen. Black must decide whether to give up the rook.",
"The rook takes your new queen. Look down the a-file.",
"Recapture with your rook. Your pawn has removed Black’s rook, leaving a winning rook ending."
],
"Promote Black’s h-pawn to a queen. If White takes it with the rook, recapture from behind.",
"The value of the promotion includes what the opponent must give up to stop it.",
"Try placing the supporting rook in front of the pawn. How many moves must you spend clearing the path?"
],
[
"Queen or rook?",
"Promotion is a choice. A new queen may cover a square you need the opponent to keep, creating a stalemate trap after a forced exchange.",
"Promote to a rook and leave the enemy king a legal move after the capture.",
[
"Choose a rook on c8. Unlike a queen, it will not control a2 from c4.",
"Black checks on c4. Before you take, count the black king’s escape squares.",
"Capture the rook. Black can still move to a2, so the game continues with a winning rook against a king."
],
"In the mirrored position, promote to a rook. Capture the checking rook and leave Black a legal king move.",
"Underpromotion can avoid stalemate. Compare the diagonals controlled by a queen and a rook on the final square.",
"Try promoting to a queen and taking the rook. Which extra diagonal changes the result?"
],
[
"A knight outpost",
"A knight is hard to dislodge when friendly pawns protect it and enemy pawns cannot drive it away.",
"Occupy a central outpost and secure its supports.",
[
"Jump to d5. Your pawns on c4 and e4 both guard the knight. Black’s c- and e-pawns have passed the squares from which they could challenge it.",
"Black develops the bishop to attack d5. If the pieces trade, which pawn could recapture?",
"Support e4 with f3. A strong outpost depends on the pawns behind it."
],
"Put Black’s knight on the advanced square protected by two black pawns that the two white central pawns cannot attack.",
"An outpost is only as stable as its support. Check which pieces can exchange your knight and which pawns can drive it away.",
"Find a hole in an opponent’s pawn structure. Plan the shortest safe route for a knight to get there."
],
[
"Control an open file",
"Rooks need clear lines. An open file offers an entry point, but you have to choose which rook can leave its old job.",
"Contest the e-file while keeping the a-pawn defended.",
[
"Bring the f-rook to e1. The rook on a1 still protects a2.",
"Black contests the same file without abandoning a7.",
"Trade on e8 with check. Count the rooks left on the file after the reply.",
"Black recaptures. Your remaining rook is still on the a-file.",
"Activate the king and cover e1. The king can help contest entry squares in an ending."
],
"Play Black. Move a rook to the open d-file while keeping a7 defended.",
"When both rooks can reach a file, consider the square each rook leaves behind.",
"Find an open file in one of your games. Identify the first square where a rook could invade."
],
[
"Break a pawn chain",
"In the French Defense, White’s advanced e5 pawn is supported from d4. Black can undermine the chain by attacking that base.",
"Build pressure on d4 with a pawn, a knight and the queen.",
[
"Challenge d4 with the c-pawn. A pawn break changes which lines your pieces can use.",
"White supports d4 with c3. Now the b1 knight cannot use that square.",
"Develop the knight to c6 and add another attack on d4.",
"White reinforces the base with a knight. Count attacks and defenses once more.",
"The queen puts pressure on b2 and lines up with d4. The c5 pawn can move with a capture to open that diagonal."
],
"Capture d4 with Black’s c-pawn. If White recaptures with the c-pawn, which square can your queen now see along the diagonal?",
"Moving the c-pawn opens the b6–d4 diagonal. An exchange can activate a piece that seemed blocked.",
"Draw the pawn chain in a French Defense position. Mark the base and two ways to attack it."
],
[
"Think ahead for both sides",
"Sometimes your best move prevents a threat before it appears. Imagine giving your opponent a free turn.",
"Give your king an escape square before activating the rook.",
[
"Play h3. With h2 vacant, a rook check along the back rank no longer traps your king.",
"Black advances on the queenside. Recheck the e-file before choosing your own plan.",
"Bring the rook to d1. Your earlier pawn move gives you time to play actively."
],
"Move Black’s flank pawn one square so the king can escape to h7.",
"One quiet move can free a piece from defensive duty. Check that the escape square is also safe from enemy attacks.",
"Before each of your next ten moves, name the move you would most fear if your opponent could play again."
],
[
"Compare candidate moves",
"A pin to a queen can be broken if you have a stronger threat. Compare the opponent’s most tempting reply with the most accurate one.",
"Calculate the attack if the queen falls and the recovery if the knight is captured.",
[
"Take the pawn on e5. The knight uncovers an attack on your queen, but your bishop now has a dangerous check.",
"Black takes the queen. Before counting material, calculate all checks on the exposed king.",
"Capture on f7 with check. The knight on e5 protects the bishop.",
"The king moves to e7. Look for a knight check that covers the last escape route.",
"The c3 knight lands on d5 with mate. Your pieces control every escape square."
],
"Black took your knight with the d-pawn instead of taking your queen. Recover the piece on the newly opened diagonal.",
"A combination depends on the opponent’s choice. After a different reply, use the line that has actually opened.",
"Write down two candidate moves. For each one, calculate your opponent’s strongest response before choosing."
],
[
"Bring the pieces together",
"In the closing sequence of the Opera Game, development, open lines and deflection combine. Follow the defenders of d8 as each move changes their jobs.",
"Open the d-file, draw the last defender away and deliver mate with a rook.",
[
"Give up the knight on b5 to disturb Black’s queenside and clear a path for your bishop.",
"The c-pawn captures on b5. Your bishop can now take with check.",
"Check from b5. A knight blocking on d7 will be pinned to the king.",
"The b8 knight interposes. Which castling move will put a rook on the d-file?",
"Castle long. The king moves to c1 and your a1 rook arrives on d1, attacking the pinned knight.",
"Black defends d7 with a rook. You can bring a second rook to the same file.",
"Take the first defender on d7. If Black recaptures, your other rook can enter.",
"The black rook on d7 is pinned. Trace the path from h1 to d1.",
"Bring your second rook to d1. The knight on f6 also screens the queen from your bishop on g5.",
"The queen leaves e7. Only the f6 knight stands between your bishop on g5 and d8.",
"Give up the bishop on d7 to pull the knight away from f6. Calculate the final two checks.",
"The g5 bishop now covers d8. The knight on d7 is blocking your rook’s path. Where can you lure it?",
"Offer the queen on b8 with check. Black must move the knight off the d-file.",
"The knight takes the queen. The d-file is clear. Which bishop protects the rook’s destination?",
"The rook on d8 is protected by the bishop on g5. The king has no escape. Checkmate."
],
"The final pattern is mirrored. Give up your queen to open the e-file, then deliver mate on the square your bishop protects.",
"Deflection works when one defender has two duties. Trace which piece must move and what that move will leave behind.",
"Play a 15+10 game and load the PGN in Free play. At three turning points, write down your candidates before checking the engine. Review the patterns you missed."
]
]
function englishCourse(original) {
  return original.map((day, i) => {
    const [title,intro,aim,notes,question,takeaway,homework] = englishLessons[i]
    if(notes.length !== day.line.length) throw Error("Unmatched lesson notes for day " + (i+1))
    return {...day,title,intro,aim,question,takeaway,homework,
      line:day.line.map(([move, ,marks],ply)=>[move,notes[ply],marks])}
  })
}

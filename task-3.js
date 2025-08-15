function bestTeam(player1, player2) {
  // You have to write your code here

  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  let score1 = player1.foul + player1.cardY + player1.cardR;
  let score2 = player2.foul + player2.cardY + player2.cardR;
  if (score1 < score2) {
    return player1.name;
  } else if (score1 > score2) {
    return player2.name;
  } else if (score1 == score2) {
    return "Tie";
  }
}

// const player1 = {
//   name: "portugal",
//   foul: 2,
//   cardY: 1,
//   cardR: 0,
// };
// const player2 = {
//   name: "argentina",
//   foul: 2,
//   cardY: 3,
//   cardR: 0,
// };

// console.log(bestTeam(player1, player2));

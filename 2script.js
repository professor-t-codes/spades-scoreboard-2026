// Array[0] is dummy slot
let scores = [0,0,0];
let bids = [0,0,0];
let bags = [0,0,0];
let books = [0,0,0];
let blinds = [false, false, false];
let wheels = [false, false, false];
let teamNames = ["", "Team 1", "Team 2"];

const MIN_BID = 4;
const MAX_BID = 10;
const MIN_BOOKS = 0;
const MAX_BOOKS = 13;

// JavaScript objects, Array[0] is dummy slot
// let team0 = { score: 0, bid: 0, bags: 0, books: 0 };
// let team1 = { score: 0, bid: 0, bags: 0, books: 0 };
// let team2 = { score: 0, bid: 0, bags: 0, books: 0 };
// let teams = [team0, team1, team2];

function addBid(team, points) {
  bids[team] += points;
  checkMaxMinBid(team);
  checkWheels(team);

  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[team];
}

function addBook(team, points) {
  books[team] += points;
  checkMaxMinBooks(team);

  let other = getOther(team);
  books[other] = MAX_BOOKS - books[team];

  document.getElementById(`score${team}`).disabled = false;
  document.getElementById(`score${other}`).disabled = false;

  document.querySelector(`.team:nth-of-type(${team}) .books`).innerHTML = books[team];
  document.querySelector(`.team:nth-of-type(${other}) .books`).innerHTML = books[other];
}

function calcScore(team) {
  // if (bids[1] + bids[2] == MAX_BOOKS) {
  //   document.getElementById(`score1`).disabled = false;
  //   document.getElementById(`score2`).disabled = false;
  // }

  for (team = 1; team <= 2; team++) {
    if (books[team] >= bids[team]) {
      let myBags = books[team] - bids[team];
      addScore(team);
      addBags(team,myBags);
    } else {
      addScore(team, -1);
    }
    resetHand(team);
    toggleButtons(team);

    document.getElementById(`lockBid${team}`).disabled = true;
    document.getElementById(`score${team}`).disabled = true;
  
    checkFinalScore(team);
  }
}

function addScore(team, mult=1) {
  doubleBid(team);
  scores[team] += bids[team] * 10 * mult;

  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[team];
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[team];
}

function addBags(team, points) {
  bags[team] += points;
  scores[team] += points;
  calcBags(team);

  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[team];
  document.querySelector(`.team:nth-of-type(${team}) .bags`).innerHTML = bags[team];
}

function resetHand(team) {
  bids[team] = 0;
  books[team] = 0;
  blinds[team] = false;
  wheels[team] = false;

  document.getElementById(`blind${team}`).checked = false;
  document.getElementById(`wheels${team}`).checked = false;
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = 0;
  document.querySelector(`.team:nth-of-type(${team}) .books`).innerHTML = 0;
}

function resetAllHands() {
  resetHand(1);
  resetHand(2);
}

function doubleBid(team) {
  blinds[team] = document.getElementById(`blind${team}`).checked;
  wheels[team] = document.getElementById(`wheels${team}`).checked;

  if (blinds[team] || wheels[team])
    bids[team] *= 2;
}

function lockBid(team) {
  books[team] = bids[team];
  document.querySelector(`.team:nth-of-type(${team}) .books`).innerHTML = books[team];

  toggleButtons(team);
}

function checkWheels(team) {
  wheels[team] = bids[team] === 10 ? true : false;
  document.getElementById(`wheels${team}`).checked = wheels[team];
}

function checkMaxMinBid(team) {
  if (bids[team] < MIN_BID) {
    bids[team] = MIN_BID;
    document.getElementById(`lockBid${team}`).disabled = false;
  } else if (bids[team] > MAX_BID) {
    bids[team] = MAX_BID;
  } 
}
function checkMaxMinBooks(team) {
  if (books[team] < MIN_BOOKS) {
    books[team] = MIN_BOOKS;
  } else if (books[team] > MAX_BOOKS) {
    books[team] = MAX_BOOKS;
  } 
}

function calcBags(team) {
  if (bags[team] >= 10) {
    bags[team] -= 10;
    scores[team] -= 100;
  }
}

function checkFinalScore(team) {
  let other = getOther(team);
  if (scores[team] > 500) {
    lockAllButtons(team);
  } else if (scores[other] > 500) {
    lockAllButtons(team);
  }
}

function assignTeams() {
  if (document.getElementById("getTeam1").value != "")
    teamNames[1] = document.getElementById("getTeam1").value;
  if (document.getElementById("getTeam2").value != "")
    teamNames[2] = document.getElementById("getTeam2").value;

  document.getElementById("teamName1").textContent = teamNames[1];
  document.getElementById("teamName2").textContent = teamNames[2];

  document.getElementById(`start`).hidden = true;
  document.getElementById(`team1`).hidden = false;
  document.getElementById(`team2`).hidden = false;
}

// switch ability of bid and book buttons
function toggleButtons(team) {
  var status = document.getElementById(`bidPlus${team}`).disabled;
  
  document.getElementById(`bidPlus${team}`).disabled = !status;
  document.getElementById(`bidMinus${team}`).disabled = !status;
  document.getElementById(`lockBid${team}`).disabled = !status;
  document.getElementById(`blind${team}`).disabled = !status;
  document.getElementById(`bookPlus${team}`).disabled = status;
  document.getElementById(`bookMinus${team}`).disabled = status;
  // document.getElementById(`score${team}`).disabled = status;

  // let bidsLocked = 
  // if (bids[1] + bids[2] == MAX_BOOKS ) {
  //   document.getElementById(`score1`).disabled = false;
  //   document.getElementById(`score2`).disabled = false;
  // }
}

// function unlockScoreButtons() {
//   let bidsLocked = document.getElementById(`lockBid1`).disabled;

//   if (bids[1] + bids[2] == MAX_BOOKS ) {
//     document.getElementById(`score1`).disabled = false;
//     document.getElementById(`score2`).disabled = false;
//   }
// }

function lockAllButtons(team) {
  // for (let i = 1; i <= 2; i++) {
    document.getElementById(`bidPlus${team}`).disabled = true;
    document.getElementById(`bidMinus${team}`).disabled = true;
    document.getElementById(`lockBid${team}`).disabled = true;
    document.getElementById(`bookPlus${team}`).disabled = true;
    document.getElementById(`bookMinus${team}`).disabled = true;
    document.getElementById(`score${team}`).disabled = true;
    document.getElementById(`blind${team}`).disabled = true;
  // }
}

function getOther(team) {
  return team === 1 ? 2 : 1;
}
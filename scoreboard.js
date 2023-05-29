// Array[0] is dummy slot

// Start Values
let teamNames = ["", 
  "Reigning Champs",
  "Good Cop, Bad Cop"
];
let timeLimit = 20; // 30
let winScore = 500; // 500

let scores = [0,0,0];
let bids = [0,0,0];
let bags = [0,0,0];
let books = [0,0,0];
let lastHands = [0,0,0];
let blinds = [false, false, false];
let wheels = [false, false, false];

const MIN_BID = 4;
const MAX_BID = 10;
const MIN_BOOKS = 0;
const MAX_BOOKS = 13;

// startGame();

function startGame() {
  // From Form
  if (document.getElementById("getTeam1").value != "") {
    teamNames[1] = document.getElementById("getTeam1").value;
  }
  if (document.getElementById("getTeam2").value != "") {
    teamNames[2] = document.getElementById("getTeam2").value;
  }
  resetGame();

  // timeLimit = document.getElementById("timeLimit").value;
  // winScore = document.getElementById("winScore").value;

  for (let i = 1; i <= 2; i++) {
    document.getElementById(`teamName_${i}`).textContent = teamNames[i];
    document.getElementById(`score_${i}`).textContent = scores[i];
    document.getElementById(`bid_${i}`).textContent = bids[i];
    document.getElementById(`bags_${i}`).textContent = bags[i];
    document.getElementById(`last_${i}`).textContent = lastHands[i];
    checkWheels(i);

    // document.getElementById(`bonus_${team}`).classList.add("boxbonuson");
    
    // if (bids[i] < 10) {
      //   document.getElementById(`bonus_${i}`).classList.remove("boxbonuson");
      //   document.getElementById(`bonus_${i}`).classList.add("boxbonusoff");
      // }
  }
  // document.getElementById(`assign`).classList.add("hidden");
  //   document.getElementById(`bonus_${i}`).classList.add("boxbonusoff");

  addHidden("form");
  addHidden("start");
  removeHidden("buttons");
  removeHidden("boxtimer");
  removeHidden("scoreboard");
  // document.getElementsByClassName("buttons").classList.remove("hidden");
  // document.getElementById(`start`).hidden = true;
  // // document.getElementById(`countdown`).hidden = true;
  // document.getElementById(`team1`).hidden = false;
  // document.getElementById(`team2`).hidden = false;
  clockSetup(timeLimit);
}

// function startGame() {
//   // document.getElementById(`team_1`).textContent = teamNames[1];
//   // document.getElementById(`team_2`).textContent = teamNames[2];

//   // timeLimit = document.getElementById("timeLimit").value;
//   // winScore = document.getElementById("winScore").value;

//   document.getElementById(`team_1`).innerHTML = teamNames[1];
//   document.getElementById(`team_2`).innerHTML = teamNames[2];

//   // document.getElementById("scoreboard").style.visibility = "visible";
// }

function addBid(team, points) {
  bids[team] += points;
  checkMaxMinBid(team);
  // checkWheels(team);

  document.getElementById(`lockBid${team}`).disabled = false;
  // document.getElementById(`bid_${team}`).innerHTML = bids[team];
  document.getElementById(`bid${team}`).value = bids[team];
}

function addBook(team, points) {
  books[team] += points;
  checkMaxMinBooks(team);
  
  let other = getOther(team);
  books[other] = MAX_BOOKS - books[team];
  unlockScoreButtons();

  // document.getElementById(`calcScore${team}`).disabled = false;
  // document.getElementById(`calcScore${other}`).disabled = false;

  document.getElementById(`books_${team}`).value = books[team];
  document.getElementById(`books_${other}`).value = books[other];
}

function calcScore(team) {
  for (team = 1; team <= 2; team++) {
    lastHands[team] = 0;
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
    document.getElementById(`calcScore${team}`).disabled = true;
  
    checkFinalScore(team);
    books[team] += 0;
    document.getElementById(`books_${team}`).value = books[team];
  }
}

function addScore(team, multi=1) {
  doubleBid(team);
  let score = bids[team] * 10 * multi;
  scores[team] += score;
  lastHands[team] += score;

  document.getElementById(`score_${team}`).innerHTML = scores[team];
  document.getElementById(`last_${team}`).innerHTML = lastHands[team];
}

function addBags(team, points) {
  bags[team] += points;
  scores[team] += points;
  lastHands[team] += points;

  calcBags(team);

  document.getElementById(`score_${team}`).innerHTML = scores[team];
  document.getElementById(`last_${team}`).innerHTML = lastHands[team];
  document.getElementById(`bags_${team}`).innerHTML = bags[team];
}

function calcBags(team) {
  if (bags[team] >= 10) {
    bags[team] -= 10;
    scores[team] -= 100;
    lastHands[team] -= 100;
  }
}

function resetHand(team) {
  bids[team] = 0;
  books[team] = 0;
  blinds[team] = false;
  wheels[team] = false;

  // document.getElementById(`blind${team}`).checked = false;
  // document.getElementById(`wheels${team}`).checked = false;
  checkWheels(team);
  document.getElementById(`bid_${team}`).innerHTML = 0;
  document.getElementById(`bid${team}`).value = 0;
  // document.getElementById(`books_${team}`).innerHTML = "X";
}

function resetAllHands() {
  resetHand(1);
  resetHand(2);
}

function resetGame() {
  scores = [0,0,0];
  bids = [0,0,0];
  bags = [0,0,0];
  books = [0,0,0];
  lastHands = [0,0,0];
  blinds = [false, false, false];
  wheels = [false, false, false];
}

function doubleBid(team) {
  // blinds[team] = document.getElementById(`blind${team}`).checked;
  // wheels[team] = document.getElementById(`wheels${team}`).checked;
  // wheels[team] = document.getElementById(`bonus_${team}`).textContent == "WHEELS";

  // if (blinds[team] || wheels[team])
  if (wheels[team])
    bids[team] *= 2;
}

function lockBid(team) {
  books[team] = bids[team];
  checkWheels(team);

  document.getElementById(`bid_${team}`).innerHTML = bids[team];
  document.getElementById(`books_${team}`).value = bids[team];

  // document.getElementById(`books${team}`).innerHTML = books[team];

  toggleButtons(team);
}

function checkWheels(team) {
  // wheels[team] = bids[team] === 10 ? true : false;
  // document.getElementById(`wheels${team}`).checked = wheels[team];
  if (bids[team] === 10) {
    document.getElementById(`bonus_${team}`).classList.add("boxbonuson");
    document.getElementById(`bonus_${team}`).classList.remove("boxbonusoff");
    document.getElementById(`bonus_${team}`).textContent = "WHEELS";
    wheels[team] = true;
  } else {
    document.getElementById(`bonus_${team}`).classList.remove("boxbonuson");
    document.getElementById(`bonus_${team}`).classList.add("boxbonusoff");
    document.getElementById(`bonus_${team}`).textContent = "";
    wheels[team] = false;
  }
}

function checkMaxMinBid(team) {
  if (bids[team] < MIN_BID) {
    bids[team] = MIN_BID;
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

function checkFinalScore(team) {
  let other = getOther(team);
  if (scores[team] > winScore || scores[other] > winScore) {
    endGame(team);
  // } else if (scores[other] > winScore) {
  //   endGame(team);
  }
}

// switch ability of bid and book buttons
function toggleButtons(team) {
  var status = document.getElementById(`bidPlus${team}`).disabled;
  
  document.getElementById(`bidPlus${team}`).disabled = !status;
  document.getElementById(`bidMinus${team}`).disabled = !status;
  document.getElementById(`lockBid${team}`).disabled = !status;
  // document.getElementById(`blind${team}`).disabled = !status;
  document.getElementById(`bookPlus${team}`).disabled = status;
  document.getElementById(`bookMinus${team}`).disabled = status;
  // document.getElementById(`calcScore${team}`).disabled = status;

  unlockScoreButtons();
}

function removeHidden(id) {
  var hiddenItems = document.getElementsByClassName(id);
  for (let i = 0; i < hiddenItems.length; i++) {
    hiddenItems[i].classList.remove("hidden");
  }
  // var hiddenID = document.getElementById(id);
  // hiddenID.classList.remove("hidden");
}

function addHidden(id) {
  var hiddenItems = document.getElementsByClassName(id);
  for (let i = 0; i < hiddenItems.length; i++) {
    hiddenItems[i].classList.add("hidden");
  }
  // var hiddenID = document.getElementById(id);
  // hiddenID.classList.add("hidden");
}

function unlockScoreButtons() {
  let locked1 = document.getElementById(`bidPlus1`).disabled;
  let locked2 = document.getElementById(`bidPlus2`).disabled;
  let books13 = (books[1] + books[2] == 13);

  // if (books13) {
  if (locked1 && locked2 && books13) {
    document.getElementById(`calcScore1`).disabled = false;
    document.getElementById(`calcScore2`).disabled = false;
  }
}

function endGame(team) {
  for (let i = 1; i <= 2; i++) {
  }
  addHidden("buttons");
  // removeHidden("start");
  addHidden("boxtimer");

  // clockSetup(0);
}

function getOther(team) {
  // return team === 1 ? 2 : 1;
  return 3 - team;
}

// Clock functions
function getTimeRemaining(endtime) {
  const total = Date.parse(endtime) - Date.parse(new Date());
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60));
  
  return { total, minutes, seconds };
}

function clockSetup(minutes=30) {
  const deadline = new Date(Date.parse(new Date()) + minutes * 60 * 1000);
  initializeClock('timer', deadline);
}

function initializeClock(id, endtime) {
  const clock = document.getElementById(id);
  const minutesSpan = clock.querySelector('.minutes');
  const colonSpan = clock.querySelector('.colon');
  const secondsSpan = clock.querySelector('.seconds');

  function updateClock() {
    const t = getTimeRemaining(endtime);
    minutesSpan.innerHTML = ('0' + t.minutes).slice(-2);
    colonSpan.innerHTML = `:`;
    secondsSpan.innerHTML = ('0' + t.seconds).slice(-2);

    if (t.total <= 0) {
      clearInterval(timeinterval);
    }
  }

  updateClock();
  const timeinterval = setInterval(updateClock, 1000);
}
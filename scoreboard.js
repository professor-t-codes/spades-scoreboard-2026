// Array[0] is dummy slot

// Start Values
let teamNames = ["", 
  "1: VA Ballers",
  "2: Team Bui"
];
let timeLimit = 30; // 30
let winScore = 350; // 500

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
let vizButtons = true; // Scoring buttons
let vizTimer = true; // Scoring buttons
let doc = opener?.document ?? document;

document.addEventListener("DOMContentLoaded", () => {
  if (doc !== document) {
    document.documentElement.classList.add('popup');
  }
  const video = document.querySelector("video");
  video.onclick = evt => {
    evt.preventDefault();
    evt.stopPropagation();
    if (video.paused) video.play();
    else video.pause();
  };
  const children = [...document.body.children];
  for (const child of children) {
    if (child.matches(".scoreboard, .boxtimer, .logos, .video")) {
      if (doc !== document) {
        child.remove();
      }
    } else {
      if (doc === document) {
        child.remove();
      }
    }
  }
});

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

  for (let i = 1; i <= 2; i++) {
    doc.getElementById(`teamName_${i}`).textContent = teamNames[i];
    doc.getElementById(`score_${i}`).textContent = scores[i];
    doc.getElementById(`bid_${i}`).textContent = bids[i];
    doc.getElementById(`bags_${i}`).textContent = bags[i];
    doc.getElementById(`last_${i}`).textContent = lastHands[i];
    checkWheels(i);
  }

  doc.querySelector(".video").remove();
  
  addHidden("form", doc);
  addHidden("start", doc);
  addHidden("team-setup", doc);
  // removeHidden("boxtimer");
  addHidden("boxtimer", doc);

  removeHidden("scoreboard", doc);

  clockSetup(timeLimit);
}

function addBid(team, points) {
  bids[team] += points;
  checkMaxMinBid(team);
  // checkWheels(team);

  document.getElementById(`lockBid${team}`).disabled = false;
  document.getElementById(`bid${team}`).value = bids[team];
}

function addBook(team, points) {
  books[team] += points;
  checkMaxMinBooks(team);
  
  let other = getOther(team);
  books[other] = MAX_BOOKS - books[team];
  unlockScoreButtons();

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
    document.getElementById(`adjust_${team}`).value = scores[team];

  }
}

function addScore(team, multi=1) {
  doubleBid(team);
  let score = bids[team] * 10 * multi;
  scores[team] += score;
  lastHands[team] += score;

  doc.getElementById(`score_${team}`).innerHTML = scores[team];
  doc.getElementById(`last_${team}`).innerHTML = lastHands[team];
}

function addBags(team, points) {
  bags[team] += points;
  scores[team] += points;
  lastHands[team] += points;

  calcBags(team);

  doc.getElementById(`score_${team}`).innerHTML = scores[team];
  doc.getElementById(`last_${team}`).innerHTML = lastHands[team];
  doc.getElementById(`bags_${team}`).innerHTML = bags[team];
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

  checkWheels(team);
  doc.getElementById(`bid_${team}`).innerHTML = 0;
  document.getElementById(`bid${team}`).value = 0;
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
  if (wheels[team])
    bids[team] *= 2;
}

function lockBid(team) {
  books[team] = bids[team];
  checkWheels(team);

  doc.getElementById(`bid_${team}`).innerHTML = bids[team];
  document.getElementById(`books_${team}`).value = bids[team];

  toggleButtons(team);
}

function checkWheels(team) {
  if (bids[team] === 10) {
    doc.getElementById(`bonus_${team}`).classList.add("boxbonuson");
    doc.getElementById(`bonus_${team}`).classList.remove("boxbonusoff");
    doc.getElementById(`bonus_${team}`).textContent = "WHEELS";
    wheels[team] = true;
  } else {
    doc.getElementById(`bonus_${team}`).classList.remove("boxbonuson");
    doc.getElementById(`bonus_${team}`).classList.add("boxbonusoff");
    doc.getElementById(`bonus_${team}`).textContent = "";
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
  }
}

// switch ability of bid and book buttons
function toggleButtons(team) {
  var status = document.getElementById(`bidPlus${team}`).disabled;
  
  document.getElementById(`bidPlus${team}`).disabled = !status;
  document.getElementById(`bidMinus${team}`).disabled = !status;
  document.getElementById(`lockBid${team}`).disabled = !status;
  document.getElementById(`bookPlus${team}`).disabled = status;
  document.getElementById(`bookMinus${team}`).disabled = status;

  unlockScoreButtons();
}

function removeHidden(id, d) {
  var hiddenItems = d.getElementsByClassName(id);
  for (let i = 0; i < hiddenItems.length; i++) {
    hiddenItems[i].classList.remove("hidden");
  }
}

function addHidden(id, d) {
  var hiddenItems = d.getElementsByClassName(id);
  for (let i = 0; i < hiddenItems.length; i++) {
    hiddenItems[i].classList.add("hidden");
  }
}

function unlockScoreButtons() {
  let locked1 = document.getElementById(`bidPlus1`).disabled;
  let locked2 = document.getElementById(`bidPlus2`).disabled;
  let books13 = (books[1] + books[2] == 13);

  if (locked1 && locked2 && books13) {
    document.getElementById(`calcScore1`).disabled = false;
    document.getElementById(`calcScore2`).disabled = false;
  }
}

function endGame(team) {
  addHidden("boxtimer", doc);
}

function showHideTimer() {
  if (vizTimer) {
    addHidden("boxtimer", doc);
    document.getElementById(`showHideTimer`).innerHTML = "Show Timer";
    vizTimer = false;
  } else {
    removeHidden("boxtimer", doc);
    document.getElementById(`showHideTimer`).innerHTML = "Hide Timer";
    vizTimer = true;
  }
}

function getOther(team) {
  return 3 - team;
}

function adjust(team) {
  let adjusted = document.getElementById(`adjust_${team}`).value;
  scores[team] = parseInt(adjusted);
  doc.getElementById(`score_${team}`).innerHTML = scores[team];
  doc.getElementById(`last_${team}`).innerHTML = "ADJ";
  checkFinalScore();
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
  const clock = doc.getElementById(id);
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

if (doc === document) {
  document.onclick = () => {
    window.open(location.href);
  };
}
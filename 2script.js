// let team1Score = 0;
// let team1Bid = 0;
// let team1Bags = 0;
// let team1Books = 0;
// let team2Score = 0;
// let team2Bid = 0;
// let team2Bags = 0;
// let team2Books = 0;

// let team1 = { score: 0, bid: 0, bags: 0, books: 0 };
// let team2 = { score: 0, bid: 0, bags: 0, books: 0 };
// let teams = [team1, team2];

// Array[0] is dummy slot
let scores = [0,0,0];
let bids = [0,0,0];
let bags = [0,0,0];
let books = [0,0,0];
let blinds = [false, false, false];
let wheels = [false, false, false];

function addBid(team, points) {
  let num = team - 1;
  num = team;
  bids[num] += points;

  if (bids[num] < 4) {
    bids[num] = 4;
  } else if (bids[num] > 10) {
    bids[num] = 10;
  } 

  checkWheels();
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[num];
}

function addBook(team, points) {
  let num = team - 1;
  num = team;
  books[num] += points;
  if (books[num] < 0) {
    books[num] = 0;
  } else if (books[num] > 13) {
    books[num] = 13;
  } 
  document.querySelector(`.team:nth-of-type(${team}) .books`).innerHTML = books[num];
}

function calcScore(team) {
  var myBags = 0;
  let num = team - 1;
  num = team;

  if (books[num] >= bids[num]) {
    myBags = books[num] - bids[num];
    addScore(team);
    addBag(team,myBags);
  } else {
    subScore(team);
  }
  resetHand(team);
}

function addBag(team, points) {
  let num = team - 1;
  num = team;

  bags[num] += points;
  scores[num] += points;

  if (bags[num] >= 10) {
    bags[num] -= 10;
    scores[num] -= 100;
  }

  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[num];
  document.querySelector(`.team:nth-of-type(${team}) .bags`).innerHTML = bags[num];
}

function addScore(team) {
  let num = team - 1;
  num = team;

  doubleBid(team);
  scores[num] += bids[num] * 10;
  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[num];
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[num];
}

function subScore(team) {
  let num = team - 1;
  num = team;

  doubleBid(team);
  scores[num] -= bids[num] * 10;
  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[num];
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[num];
}

function resetHand(team) {
  let num = team - 1;
  num = team;

  bids[num] = 0;
  books[num] = 0;
  blinds[num] = false;
  wheels[num] = false;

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
  let num = team - 1;
  num = team;

  for(let i = 1; i <= 2; i++) {
    // blinds[i] = document.getElementById(`blind${i+1}`).checked;
    // wheels[i] = document.getElementById(`wheels${i+1}`).checked;
    blinds[i] = document.getElementById(`blind${i}`).checked;
    wheels[i] = document.getElementById(`wheels${i}`).checked;
  }

  if (blinds[num] || wheels[num])
    bids[num] *= 2;
}

function lockBid(team) {
  let num = team - 1;
  num = team;
  books[num] = bids[num];
  document.querySelector(`.team:nth-of-type(${team}) .books`).innerHTML = books[num];
}

function checkWheels() {
  for(let i = 1; i < 3; i++) {
    wheels[i] = bids[i] === 10 ? true : false;
    // document.getElementById(`wheels${i+1}`).checked = wheels[i];
    document.getElementById(`wheels${i}`).checked = wheels[i];
  }
}

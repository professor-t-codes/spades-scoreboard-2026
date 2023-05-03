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
  bids[team] += points;

  if (bids[team] < 4) {
    bids[team] = 4;
  } else if (bids[team] > 10) {
    bids[team] = 10;
  } 

  checkWheels(team);
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[team];
}

function addBook(team, points) {
  books[team] += points;
  if (books[team] < 0) {
    books[team] = 0;
  } else if (books[team] > 13) {
    books[team] = 13;
  } 
  document.querySelector(`.team:nth-of-type(${team}) .books`).innerHTML = books[team];
}

function calcScore(team) {
  var myBags = 0;

  if (books[team] >= bids[team]) {
    myBags = books[team] - bids[team];
    addScore(team);
    addBag(team,myBags);
  } else {
    subScore(team);
  }
  resetHand(team);
}

function addBag(team, points) {
  bags[team] += points;
  scores[team] += points;

  if (bags[team] >= 10) {
    bags[team] -= 10;
    scores[team] -= 100;
  }

  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[team];
  document.querySelector(`.team:nth-of-type(${team}) .bags`).innerHTML = bags[team];
}

function addScore(team) {
  doubleBid(team);
  scores[team] += bids[team] * 10;
  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[team];
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[team];
}

function subScore(team) {
  doubleBid(team);
  scores[team] -= bids[team] * 10;
  document.querySelector(`.team:nth-of-type(${team}) .score`).innerHTML = scores[team];
  document.querySelector(`.team:nth-of-type(${team}) .bid`).innerHTML = bids[team];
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
}

function checkWheels(team) {
  wheels[team] = bids[team] === 10 ? true : false;
  document.getElementById(`wheels${team}`).checked = wheels[team];
}

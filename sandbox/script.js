let team1Score = 0;
let team1Bid = 0;
let team2Score = 0;
let team2Bid = 0;
let team1Bags = 0;
let team2Bags = 0;
let team1Books = 0;
let team2Books = 0;

// var x = document.getElementById("myNumber");

// function addScore(team, points) {
//   if (team === 1) {
//     team1Score += points;
//     document.querySelector(".team:nth-of-type(1) .score").innerHTML = team1Score;
//   } else if (team === 2) {
//     team2Score += points;
//     document.querySelector(".team:nth-of-type(2) .score").innerHTML = team2Score;
//   }
// }

function addBid(team, points) {
  if (team === 1) {
    team1Bid += points;
    if (team1Bid < 4) {
      team1Bid = 4;
    } else if (team1Bid > 10) {
      team1Bid = 10;
    } 
    
    if (team1Bid == 10) {
      document.getElementById("wheels1").checked = true;
    } else {
      document.getElementById("wheels1").checked = false;
    }
    document.querySelector(".team:nth-of-type(1) .bid").innerHTML = team1Bid;
  } else if (team === 2) {
    team2Bid += points;
    if (team2Bid < 4) {
      team2Bid = 4;
    } else if (team2Bid > 10) {
      team2Bid = 10;
    }

    if (team1Bid == 10) {
      document.getElementById("wheels1").checked = true;
    } else {
      document.getElementById("wheels1").checked = false;
    }
    document.querySelector(".team:nth-of-type(2) .bid").innerHTML = team2Bid;
  }
}

function addBook(team, points) {
  if (team === 1) {
    team1Books += points;
    if (team1Books < 0) {
      team1Books = 0;
    } else if (team1Books > 13) {
      team1Books = 13;
    } 
    // if (team1Bid == 10) {
    //   document.getElementById("wheels1").checked = true;
    // } else {
    //   document.getElementById("wheels1").checked = false;
    // }
    document.querySelector(".team:nth-of-type(1) .books").innerHTML = team1Books;
  } else if (team === 2) {
    team2Books += points;
    if (team2Books < 0) {
      team2Books = 0;
    } else if (team2Books > 13) {
      team2Books = 13;
    } 
    document.querySelector(".team:nth-of-type(2) .books").innerHTML = team2Books;
  }
}

function calcScore(team) {
  var myBags = 0;
  if (team === 1) {
    if (team1Books >= team1Bid) {
      myBags = team1Books - team1Bid;
      addScore(1);
      addBag(1,myBags);
    } else {
      subScore(1);
    }
  } else {
    if (team2Books >= team2Bid) {
      myBags = team2Books - team2Bid;
      addScore(2);
      addBag(2,myBags);
    } else {
      subScore(2);
    }
  }
}

function addBags(team) {

}

function addBag(team, points) {
  if (team === 1) {
    // if (team1Bags <= 0 && points < 0) {
    //   team1Bags = 0;
    //   points = 0;
    // }

    team1Bags += points;
    team1Score += points;
    if (team1Bags >= 10) {
      team1Bags -= 10;
      team1Score -= 100;
    }
    document.querySelector(".team:nth-of-type(1) .score").innerHTML = team1Score;
    document.querySelector(".team:nth-of-type(1) .bags").innerHTML = team1Bags;
  } else if (team === 2) {
    // if (team2Bags <= 0 && points < 0) {
    //   team2Bags = 0;
    //   }

    team2Bags += points;
    team2Score += points;
    if (team2Bags >= 10) {
      team2Bags -= 10;
      team2Score -= 100;
      // document.querySelector(".team:nth-of-type(2) .score").innerHTML = team2Score;
      // document.querySelector(".team:nth-of-type(2) .bags").innerHTML = team2Bags;
    } 
    document.querySelector(".team:nth-of-type(2) .score").innerHTML = team2Score;
    document.querySelector(".team:nth-of-type(2) .bags").innerHTML = team2Bags;
  }
}

function addScore(team) {
  // let blind1 = document.getElementById("blind1").checked;
  // let wheels1 = document.getElementById("wheels1").checked;
  // let blind2 = document.getElementById("blind2").checked;
  // let wheels2 = document.getElementById("wheels2").checked;

  if (team === 1) {
    // if (blind1 || wheels1) {
    //   team1Bid *= 2;
    // }
    doubleBid(1);
    team1Score += team1Bid * 10;
    document.querySelector(".team:nth-of-type(1) .score").innerHTML = team1Score;
    document.querySelector(".team:nth-of-type(1) .bid").innerHTML = 0;
  } else if (team === 2) {
    // if (blind2 || wheels2) {
    //   team1Bid *= 2;
    // }
    doubleBid(2);
    team2Score += team2Bid * 10;
    // team2Bid = 0;
    document.querySelector(".team:nth-of-type(2) .score").innerHTML = team2Score;
    document.querySelector(".team:nth-of-type(2) .bid").innerHTML = 0;
  }
  resetHand(team);
}

function subScore(team) {
  if (team === 1) {
    doubleBid(1);
    team1Score -= team1Bid * 10;
    // team1Bid = 0;
    document.querySelector(".team:nth-of-type(1) .score").innerHTML = team1Score;
    // document.querySelector(".team:nth-of-type(1) .bid").innerHTML = 0;
  } else if (team === 2) {
    doubleBid(2);
    team2Score -= team2Bid * 10;
    // team2Bid = 0;
    document.querySelector(".team:nth-of-type(2) .score").innerHTML = team2Score;
    // document.querySelector(".team:nth-of-type(2) .bid").innerHTML = 0;
  }
  resetHand(team);
}

function resetHand(team) {
  if (team === 1) {
    team1Bid = 0;
    document.getElementById("blind1").checked = false;
    document.getElementById("wheels1").checked = false;
    document.querySelector(".team:nth-of-type(1) .bid").innerHTML = 0;
    document.querySelector(".team:nth-of-type(1) .books").innerHTML = 0;
  } else {
    team2Bid = 0;
    document.getElementById("blind2").checked = false;
    document.getElementById("wheels2").checked = false;
    document.querySelector(".team:nth-of-type(2) .bid").innerHTML = 0;
    document.querySelector(".team:nth-of-type(2) .books").innerHTML = 0;
  }
}

function resetAllHands() {
  resetHand(1);
  resetHand(2);
}

function doubleBid(team) {
  let blind1 = document.getElementById("blind1").checked;
  let blind2 = document.getElementById("blind2").checked;
  let wheels1 = document.getElementById("wheels1").checked;
  let wheels2 = document.getElementById("wheels2").checked;

  if (team == 1 && (blind1 || wheels1)) {
    team1Bid *= 2;
  } else if (team == 2 && (blind2 || wheels2)) {
    team2Bid *= 2;
  }
}

function lockBid(team) {
  if (team === 1) {
    team1Books = team1Bid;
    document.querySelector(".team:nth-of-type(1) .books").innerHTML = team1Books;
  } else {
    team2Books = team2Bid;
    document.querySelector(".team:nth-of-type(2) .books").innerHTML = team2Books;
  }
}
  // 1️⃣ Computer choice function
function computerChoice(){
  let randomno = Math.random() * 3;
  if(randomno <= 1){
    return 'Bat';
  } else if(randomno > 1 && randomno <= 2){
    return 'Ball';
  } else {
    return 'Stump';
  }
}

// 2️⃣ Game logic
function getResult(userMove, computerMove){
  if(userMove === 'Bat'){
    if(computerMove === 'Ball'){
      score.win++;
      return 'You Won';
    } else if(computerMove === 'Bat'){
      score.tie++;
      return "It's a tie";
    } else if(computerMove === 'Stump'){
      score.lost++;
      return 'Computer Won';
    }
  } else if(userMove === 'Ball'){
    if(computerMove === 'Bat'){
      score.lost++;
      return 'Computer Won';
    } else if(computerMove === 'Stump'){
      score.win++;
      return 'You Won';
    } else if(computerMove === 'Ball'){
      score.tie++;
      return "It's a tie";
    }
  } else if(userMove === 'Stump'){
    if(computerMove === 'Bat'){
      score.win++;
      return 'You Won';
    } else if(computerMove === 'Stump'){
      score.tie++;
      return "It's a tie";
    } else if(computerMove === 'Ball'){
      score.lost++;
      return 'Computer Won';
    }
  }
}

// 3️⃣ Show result on UI
function showResult(userMove, computerMove, result){
  localStorage.setItem('score', JSON.stringify(score));
  document.querySelector('#userMove').innerText = `You have chosen ${userMove}`;
  document.querySelector('#computerMove').innerText = `Computer choice is ${computerMove}`;
  document.querySelector('#result').innerText = result;
  document.querySelector('#score').innerText = score.displayScore();
}

// 4️⃣ Reset score
function resetScore(){
  localStorage.removeItem('score');
  score = { win: 0, lost: 0, tie: 0 };
  score.displayScore = function(){
    return `Score: Win: ${score.win}, Lost: ${score.lost}, Tie: ${score.tie}`;
  };
  document.querySelector('#userMove').innerText = '';
  document.querySelector('#computerMove').innerText = '';
  document.querySelector('#result').innerText = 'Score has been reset!';
  document.querySelector('#score').innerText = score.displayScore();
}

// 5️⃣ Initialize score on page load
let scoreStr = localStorage.getItem('score');
let score;

if(scoreStr && scoreStr !== "undefined"){
  try {
    score = JSON.parse(scoreStr);
  } catch(e){
    score = { win: 0, lost: 0, tie: 0 };
  }
} else {
  score = { win: 0, lost: 0, tie: 0 };
}

score.displayScore = function(){
  return `Score: Win: ${score.win}, Lost: ${score.lost}, Tie: ${score.tie}`;
};

// Show initial score
document.querySelector('#score').innerText = score.displayScore();

var wordLetters    = ['G', 'O', 'A', 'T']; 
var guessedLetters = ['_', '_', '_', '_'];

var reward = 0;         
var triedLetters = [];         

function showState(message) {
  console.log('Current: ' + guessedLetters.join(''));
  if (message) {
    console.log(message);
  }
  console.log('Reward: $' + reward);
}

function guessLetter(letter) {
  if (!letter || letter.length !== 1) {
    console.log('Please guess exactly one letter.');
    return;
  }
  letter = letter.toUpperCase();
  if (!letter.match(/[A-Z]/)) {
    console.log('Use letters A–Z only.');
    return;
  }

  // already tried?
  if (triedLetters.indexOf(letter) !== -1) {
    console.log('You already tried "' + letter + '".');
    return;
  }
  triedLetters.push(letter);

  var goodGuess = false;
  var moreToGuess = false;
  var foundCount = 0;

  // go through each position
  for (var i = 0; i < wordLetters.length; i++) {
    if (wordLetters[i] === letter && guessedLetters[i] === '_') {
      guessedLetters[i] = letter;
      goodGuess = true;
      foundCount = foundCount + 1;
    }
    if (guessedLetters[i] === '_') {
      moreToGuess = true;
    }
  }

  if (goodGuess) {
    var spin = Math.floor(Math.random() * 100) + 50;
    var won = spin * foundCount;
    reward = reward + won;
    console.log('Yay, you found ' + foundCount + ' "' + letter + '" (+$' + won + ')');
  } else {
    // penalty for wrong guess
    var penalty = 10;
    reward = reward - penalty;
    console.log('Oh noes, that\'s not right! (-$' + penalty + ')');
  }

  showState(); // log current guessed letters and reward

  // if there are no more underscores, you've won
  if (!moreToGuess) {
    console.log('YOU WON! Final word: ' + guessedLetters.join(''));
    console.log('Final reward: $' + reward);
  }
}

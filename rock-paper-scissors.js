let score = JSON.parse(localStorage.getItem('score')) || {
        wins: 0,
        losses: 0,
        ties: 0
      };

      updateScoreElem();

      function playGame (playerMove) {

        const computerMove = pickComputerMove();

        let result = '';

        if (playerMove === computerMove) {
          result = 'Tie.';
        }

        else if (
          playerMove === 'rock' && computerMove === 'scissors' ||
          playerMove === 'paper' && computerMove === 'rock' ||
          playerMove === 'Scissors' && computerMove === 'paper'
        ) {
          result = 'You win.';
        }

        else {
          result = 'You lose.';
        }

        if(result == 'You win.') {
          score.wins++;
        } else if(result == 'You lose.') {
          score.losses++;
        } else {
          score.ties++;
        }

        localStorage.setItem('score', JSON.stringify(score));

        updateScoreElem();

        document.querySelector('.js-result').innerHTML = result;

        document.querySelector('.js-moves').innerHTML = `You
      <img class="move-icon" src="${playerMove}-emoji.png">
      <img class="move-icon" src="${computerMove}-emoji.png">
      Computer`;
      } 

      function updateScoreElem() {
        document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
      }

      function pickComputerMove() {
        const randomNumber = Math.random();

        let computerMove = '';
      
        if (randomNumber >= 0 && randomNumber < 1/3) {
          computerMove = 'rock';
        } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
          computerMove = 'paper';
        } else if (randomNumber >= 2/3 && randomNumber < 1) {
          computerMove = 'scissors';
        }

        return computerMove;
      }
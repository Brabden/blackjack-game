    // Variables
    let deck = [];
    let playerHand = [];
    let dealerHand = [];
    //Could've added the data in another sheet
    const suits = ['♠', '♥', '♦', '♣'];
    const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    //--------------------------------------------
    const startBtn = document.getElementById('start');
    const hitBtn = document.getElementById('hit');
    const standBtn = document.getElementById('stand');
    const playerDiv = document.getElementById('player-hand');
    const dealerDiv = document.getElementById('dealer-hand');
    const statusDiv = document.getElementById('status');

    // Creates and shuffles deck
    function createDeck() {
      deck = [];
      for (let suit of suits) {
        for (let value of values) {
          deck.push({ suit, value });
        }
      }
      // Shuffles deck
      for (let index = deck.length - 1; index > 0; index--) {
        const index2 = Math.floor(Math.random() * (index + 1));
        [deck[index], deck[index2]] = [deck[index2], deck[index]];
      }
    }
    // Gets card value
    function getCardValue(card) {
      if (['K', 'Q', 'J'].includes(card.value)) return 10;
      if (card.value === 'A') return 11;
    //Found here -> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
    //In short just needed a tool to turn a string into a number  
      return parseInt(card.value);
    }
    // Calculates total in hand
    function calculateTotal(hand) {
      let total = 0;
      let aces = 0;
      for (let card of hand) {
        total += getCardValue(card);
        if (card.value === 'A') aces++;
      }
      while (total > 21 && aces > 0) {
        total -= 10;
        aces--;
      }
      return total;
    }
    // Starts off hiding first card of dealer
    function renderHands(hideDealerFirstCard = false) {
      playerDiv.textContent = 'Player: ' + playerHand.map(c => c.value + c.suit).join(' ') +
        ' (' + calculateTotal(playerHand) + ')';
    //Map function found here -> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map  
    //Executes for each element in an array and returns its value in a new array
      if (hideDealerFirstCard) {
        dealerDiv.textContent = 'Dealer: [x] ' + dealerHand.slice(1).map(c => c.value + c.suit).join(' ');
      } else {
        dealerDiv.textContent = 'Dealer: ' + dealerHand.map(c => c.value + c.suit).join(' ') +
          ' (' + calculateTotal(dealerHand) + ')';
      }
    }
    //Function to end the game of conditions are met
    function endGame(message) {
      statusDiv.textContent = message;
      hitBtn.disabled = true;
      standBtn.disabled = true;
      renderHands(false);
    }
    //Function to check if the player busted (if their value is >21)
    function checkPlayerBust() {
      if (calculateTotal(playerHand) > 21) {
        endGame('Busted! Dealer wins.');
        return true;
      }
      return false;
    }
    //Win or lose or tie conditions
    function dealerPlay() {
      while (calculateTotal(dealerHand) < 17) {
        dealerHand.push(deck.pop());
      }

      const playerTotal = calculateTotal(playerHand);
      const dealerTotal = calculateTotal(dealerHand);

      if (dealerTotal > 21) {
        endGame('Dealer busted! You win!');
      } else if (dealerTotal > playerTotal) {
        endGame('Dealer wins...');
      } else if (dealerTotal < playerTotal) {
        endGame('You win!!');
      } else {
        endGame('You tied.');
      }
    }

    // Adding event listeners
    startBtn.addEventListener('click', function () {
      createDeck();
      playerHand = [deck.pop(), deck.pop()];
      dealerHand = [deck.pop(), deck.pop()];
//Found here https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop

      hitBtn.disabled = false;
      standBtn.disabled = false;
      statusDiv.textContent = '';

      renderHands(true);
    });

    hitBtn.addEventListener('click', function () {
      playerHand.push(deck.pop());
      renderHands(true);
      checkPlayerBust();
    });

    standBtn.addEventListener('click', function () {
      hitBtn.disabled = true;
      standBtn.disabled = true;
      dealerPlay();
    });

let secretNumber;
let attempts;

function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById('attempts').textContent = attempts;
    document.getElementById('guessInput').value = '';
    document.getElementById('result').textContent = '';
    document.getElementById('result').className = 'result';
    document.getElementById('guessInput').focus();
}

function checkGuess() {
    const guessInput = document.getElementById('guessInput');
    const result = document.getElementById('result');
    const attemptsDisplay = document.getElementById('attempts');
    
    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        result.textContent = '请输入1-100之间的有效数字！';
        result.className = 'result too-high';
        return;
    }
    
    attempts++;
    attemptsDisplay.textContent = attempts;
    
    if (guess === secretNumber) {
        result.textContent = `🎉 恭喜！你猜对了！答案就是 ${secretNumber}！你用了 ${attempts} 次猜中！`;
        result.className = 'result success';
        guessInput.disabled = true;
    } else if (guess > secretNumber) {
        result.textContent = '📉 猜大了！再试试更小的数字。';
        result.className = 'result too-high';
    } else {
        result.textContent = '📈 猜小了！再试试更大的数字。';
        result.className = 'result too-low';
    }
    
    guessInput.value = '';
    guessInput.focus();
}

document.getElementById('guessBtn').addEventListener('click', checkGuess);
document.getElementById('resetBtn').addEventListener('click', initGame);

document.getElementById('guessInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

initGame();
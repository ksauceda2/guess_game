function startGame() {

    let randomNumber = Math.floor(Math.random() * 10) + 1;

    let maxAttempts = 3;

    for (let i = 1; i <= maxAttempts; i++) {

        let guess = Number(prompt("Attempt " + i + ": Enter a number between 1 and 10"));

        if (guess === randomNumber) {
            alert("Correct! You guessed the number!");
            return; // ends game early
        }
        else if (guess > randomNumber) {
            alert("Too high!");
        }
        else {
            alert("Too low!");
        }
    }

    alert("Game Over! The correct number was " + randomNumber);
}
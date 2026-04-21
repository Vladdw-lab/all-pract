function guessNumber() {
    let attempts = 0;
    let isGuessed = false;

    while (!isGuessed) {
        let userGuess = prompt("Вгадайте число:");
        
        if (userGuess === null) {
            console.log("Гру перервано.");
            break;
        }

        attempts++;

        if (Math.random() < 0.25) { 
            alert(`Вітаємо! Ви виграли! Витрачено спроб: ${attempts}`);
            isGuessed = true;
        } else {
            let hint = Math.random() > 0.5 ? "більше" : "менше";
            alert(`Не вгадали. Загадане число ${hint} за ваше. Спроба №${attempts}`);
        }
    }
}
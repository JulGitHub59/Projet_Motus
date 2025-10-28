document.addEventListener('DOMContentLoaded', function () {
    // Je récupère ma grille table
    const grid = document.getElementById("grid");
    const resetStat = document.getElementById("resetStat");
    const keyboardDiv = document.getElementById("keyboard");
    const keyboard = [
        ['A', 'Z', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['Q', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M'],
        ['W', 'X', 'C', 'V', 'B', 'N', '⌫', 'Valider']
    ]
    // Je crée ma variable pour accueillir le mot aléatoire
    let randomWord;
    // Varible de mon mot en tableau
    let randomWordArray;
    // Varible qui stocke sous forme de tableau les bonnes lettres
    let goodLetters = [];
    // Nombre d'essaie maximum
    const maxAttempt = 6;
    // Tableau pour stocker tout mes td, pour gérer les td plus facilement 
    const gridElements = []
    // Position de l'utilisateur dans la grille sur l'horizontale 
    let positionX = 1;
    // Position de l'utilisateur dans la grille sur la verticale 
    let positionY = 0;
    // Regex pour vérifier que le charactere recu soit une lettre 
    const regex = /^[A-Za-z]$/;
    // Crée un tableau vide pour accueillir les lettres de mon user
    let wordUser = [];

    // Récupere l'element wons-game
    const wonsGame = document.getElementById("wons-game");
    // Je vérifie que wonsGame existe dans mon localStorage
    if (localStorage.getItem('wonsGame')) {
        // Je met la valeur de mon localStorage dans ma div
        wonsGame.innerText = localStorage.getItem('wonsGame');
    }
    const playGame = document.getElementById("play-game");
    if (localStorage.getItem('playGame')) {
        playGame.innerText = localStorage.getItem('playGame');
    }
    const tryCount = document.getElementById("try-count");
    if (localStorage.getItem('tryCount')) {
        tryCount.innerText = localStorage.getItem('tryCount');
    }
    const averageTry = document.getElementById("average-try");
    if (localStorage.getItem('averageTry')) {
        averageTry.innerText = localStorage.getItem('averageTry');
    }

    // Bouton reset pour supprimer le localStorage
    resetStat.addEventListener('click', function () {
        localStorage.clear();
        wonsGame.innerText = 0;
        playGame.innerText = 0;
        tryCount.innerText = 0;
        averageTry.innerText = 0;
    })


    drawKeyboard();
    // fetch function javaScript qui vient chercher des données 
    play();


    // J'écoute les touches de mon clavier physiques
    document.addEventListener("keydown", function (e) {
        // Si ma touche tape est Enter j'appelle la fonction validate
        if (e.key == "Enter") {
            validate();
            return;
        }

        // Si ma touche tape est Backspace j'appelle la fonction deleteLastCharactere
        if (e.key == "Backspace") {
            deleteLastCharactere();
            return;
        }

        // Si ma touche tape est Delete j'appelle la fonction resetRow
        if (e.key == "Delete") {
            resetRow();
        }

        // Si ma touche tape valide le regec j'appelle la fonction addCharactere
        if (regex.test(e.key)) {
            addCharactere(e.key);
        }
    })

    // Function pour crée ma grille de jeu
    function drawGrid() {
        // Crée les lignes du tableau 
        for (let index = 0; index < maxAttempt; index++) {
            // Crée du tr
            let tr = document.createElement('tr');
            // Création d'un tableau vide pour la ligne afin d'accueillir mes td
            gridElements[index] = [];
            // Crée les colonnes du tableau
            for (let j = 0; j < randomWord.length; j++) {
                // Création de mes td
                let td = document.createElement('td');
                // Ajout du td dans mon tr
                tr.appendChild(td);
                // Ajout des td dans mon tableau double dimension
                gridElements[index][j] = td;
            }
            // Ajout de mon tr dans ma table
            grid.appendChild(tr);
        }
    }


    // Function printFirstLetter qui est appelé a chaque fois que je passe a la ligne
    function printFirstLetter() {
        // Des que je passe a la ligne je remet le mot de l'utilisateur à zéro 
        wordUser = [];
        // Je met la première lettre sur ma ligne
        gridElements[positionY][0].innerText = randomWord[0];
        gridElements[positionY][positionX].classList.add("active")
        // J'ajoute la première lettre a mon tableau userWord
        wordUser.push(randomWord[0])
        // Je parcours le tableau des bonnes lettre pour les afficher sur ma nouvelle ligne
        for (let index = 0; index < goodLetters.length; index++) {
            const element = goodLetters[index];
            if (element) {
                gridElements[positionY][index].innerText = element;
            }
        }
    }

    // Function pour ajouter le charactere dans ma table
    function addCharactere(charactere) {
        // Transforme le charactere en majuscule
        charactere = charactere.toUpperCase();
        // Si la position de mon user dans le tableau est inférieur a la longueur de mon mot je continue
        if (positionX < randomWord.length) {
            gridElements[positionY][positionX].classList.remove("active")
            // Je met le charactere tape a la position du user dans mon tableau
            gridElements[positionY][positionX].innerText = charactere;
            // La position de mon user (curseur) se déplace a droite
            positionX++;

            // Je vérifie que j'ai un element dans gridElements[positionY][positionX] pour lui mettre la class active
            if (gridElements[positionY][positionX]) {
                gridElements[positionY][positionX].classList.add("active")
            }

            // J'ajoute le charactere dans le tableau wordUser pour la vérification plus tard
            wordUser.push(charactere);
        }
    }

    // Function appeler quand je valide le mot tester par le user
    function validate() {
        // Je vérifie que le mot du user correspond au nombre de lettre de mon mot aleatoire
        if (wordUser.length == randomWord.length) {
            tryCount.innerText = parseInt(tryCount.innerText) + 1;
            localStorage.setItem('tryCount', parseInt(tryCount.innerText))
            randomWordArray = randomWord.split('');

            // récupère la valeur de la function checkWord
            let itsWin = checkWord();
            // Si itsWin == true alors j'arrete ma function
            if (itsWin) {
                return;
            }
            // Appelle de la fonction pour check les lettres bien placés
            checkGoodLetter();
            // Appelle de la fonction pour check les lettres mal placés
            checkBadLetter();
            letterNotExist();
            // Vérification de ma position vertical pour savoir si j'ai perdu
            if (positionY >= maxAttempt - 1) {
                alert("tu as perdu le mot était " + randomWord);
                goodLetters = [];
                playGame.innerText = parseInt(playGame.innerText) + 1;
                averageTry.innerText = parseInt(tryCount.innerText) / parseInt(playGame.innerText);
                localStorage.setItem('playGame', parseInt(playGame.innerText));
                localStorage.setItem('averageTry', parseInt(tryCount.innerText) / parseInt(playGame.innerText));
                grid.innerHTML = '';
                play();
                return;
            }
            // Je passe a la ligne suivante
            positionY++;
            // Je remet le user sur la colonne 2 pour rentrer la deuxième lettre du mot sur la nouvelle ligne
            positionX = 1;
            // Appelle de la function printFirstLetter
            printFirstLetter();

        }
    }

    // function pour supprimer le dernier charactere rentré par le user
    function deleteLastCharactere() {
        if (positionX > 1) {

            if (gridElements[positionY][positionX]) {

                gridElements[positionY][positionX].classList.remove("active")
            }

            // Je déplace le curseur vers la gauche de 1
            positionX--;
            gridElements[positionY][positionX].classList.add("active")

            // Je supprime le contenu de cette case 
            gridElements[positionY][positionX].innerText = '';
            // Supprime le dernière element de mon tableau
            wordUser.pop();
        }
    }

    // function pour remettre a zero la ligne sauf la première lettre
    function resetRow() {
        // Je traverse mes td de ma ligne actuelle de la droite vers la gauche pour les remettres 
        // à zéro 
        for (let index = randomWord.length - 1; index > 0; index--) {
            gridElements[positionY][index].innerText = '';
        }
        // remet le user a la colonne 2
        positionX = 1;
        // Remet le mot du user a zero
        wordUser = [];
        // AJoute la premiere lettre du mot aleatoire dans le tableau du userWord
        wordUser.push(randomWord[0])
        gridElements[positionY][positionX].classList.add("active")

    }

    function checkGoodLetter() {
        for (let index = 0; index < randomWord.length; index++) {
            for (let j = 0; j < wordUser.length; j++) {
                if (randomWord[index] == wordUser[index]) {
                    gridElements[positionY][index].classList.add("goodLetter");
                    if (gridElements[positionY + 1]) {
                        gridElements[positionY + 1][index].innerText = randomWord[index];
                    }
                    randomWordArray[index] = null;
                    goodLetters[index] = randomWord[index];
                    let letter = document.getElementsByClassName('letter');
                    let element = Array.from(letter).find(lett => lett.innerText == randomWord[index])
                    element.classList.add('goodLetter')
                }
            }
        }
    }

    function checkBadLetter() {
        for (let index = 0; index < randomWord.length; index++) {
            const letter = wordUser[index];

            // Ignore si déjà bonne place
            if (letter === randomWord[index]) continue;

            // Si la lettre existe encore quelque part dans randomWordArray
            if (randomWordArray.includes(letter)) {
                gridElements[positionY][index].classList.add("badLetter");

                // On enlève UNE occurrence de cette lettre pour éviter de la compter plusieurs fois
                randomWordArray[randomWordArray.indexOf(letter)] = null;

                let currentLetter = document.getElementsByClassName('letter');
                let element = Array.from(currentLetter).find(lett => lett.innerText == letter)
                element.classList.add('badLetter')
            }
        }
    }

    function letterNotExist() {
        for (let index = 0; index < wordUser.length; index++) {
            if (!randomWord.includes(wordUser[index])) {
                let currentLetter = document.getElementsByClassName('letter');
                let element = Array.from(currentLetter).find(lett => lett.innerText == wordUser[index])
                element.classList.add('notExist')
            }

        }
    }

    function checkWord() {
        if (randomWord == wordUser.join('')) {
            wonsGame.innerText = parseInt(wonsGame.innerText) + 1;
            playGame.innerText = parseInt(playGame.innerText) + 1;
            averageTry.innerText = parseInt(tryCount.innerText) / parseInt(playGame.innerText);
            localStorage.setItem('wonsGame', parseInt(wonsGame.innerText))
            localStorage.setItem('playGame', parseInt(playGame.innerText))
            localStorage.setItem('averageTry', parseInt(tryCount.innerText) / parseInt(playGame.innerText))

            grid.innerHTML = '';
            play();
            return true;
        }
    }

    function play() {
        fetch("../data/words.json").then(response => {
            // transforme les data en JSON
            return response.json();
        }).then(data => {
            // Génère le mot aléatoire
            randomWord = data.words[Math.floor(Math.random() * data.words.length)]
            randomWordArray = randomWord.split('');
            console.log(randomWord);
            goodLetters = [];
            positionY = 0;
            positionX = 1;
            // Appelle de la fonction drawGrid
            drawGrid();
            gridElements[positionY][positionX].classList.add("active")
            // Appelle de la fonction printFirstLetter
            printFirstLetter();
        })
    }

    function drawKeyboard() {
        for (let index = 0; index < keyboard.length; index++) {
            let row = keyboard[index];
            let div = document.createElement('div');
            div.classList.add('letters-row')
            for (let j = 0; j < row.length; j++) {
                let letter = row[j];
                const button = document.createElement('button');
                button.classList.add("letter");
                button.innerText = letter;
                div.appendChild(button);
                if (letter == "⌫") {
                    button.id = "backspace";
                    button.addEventListener('click', function () {
                        deleteLastCharactere();
                    })
                } else if (letter == "Valider") {
                    button.addEventListener('click', function () {
                        validate();
                    })
                } else {
                    button.addEventListener('click', function () {
                        addCharactere(letter);
                    })
                }
            }
            keyboardDiv.appendChild(div);
        }
    }
})
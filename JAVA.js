// ========== GAME DATA ========== 
const gamesData = {
    crossword: {
        grid: [
            ['C', 'A', 'S', 'A'],
            ['A', null, 'O', 'M'],
            ['T', 'O', 'L', 'A'],
            ['E', 'R', 'A', 'R']
        ],
        across: [
            { number: 1, clue: 'Abitazione', word: 'CASA', row: 0, col: 0 },
            { number: 4, clue: 'Autista', word: 'COMA', row: 1, col: 2 },
            { number: 5, clue: 'Misurazione', word: 'TOLA', row: 2, col: 0 },
            { number: 7, clue: 'Raro', word: 'ERAR', row: 3, col: 0 }
        ],
        down: [
            { number: 1, clue: 'Mammifero', word: 'CATE', row: 0, col: 0 },
            { number: 2, clue: 'Soluzione', word: 'AMOR', row: 0, col: 1 },
            { number: 3, clue: 'Frazione', word: 'SOAR', row: 0, col: 2 },
            { number: 6, clue: 'Colore', word: 'AMOR', row: 2, col: 2 }
        ]
    },
    trueFalse: [
        { question: 'La Terra è il terzo pianeta dal Sole', answer: true },
        { question: 'L\'acqua bolle a 100°C a livello del mare', answer: true },
        { question: 'La Gioconda è stata dipinta da Michelangelo', answer: false },
        { question: 'La Grande Muraglia Cinese è visibile dalla Luna ad occhio nudo', answer: false },
        { question: 'Il Brasile è il paese più grande dell\'America Latina', answer: true }
    ],
    quiz: [
        {
            question: 'Quale è la capitale dell\'Italia?',
            options: ['Roma', 'Milano', 'Venezia', 'Firenze'],
            correct: 0
        },
        {
            question: 'Quale è il pianeta più grande del Sistema Solare?',
            options: ['Saturno', 'Giove', 'Nettuno', 'Urano'],
            correct: 1
        },
        {
            question: 'Chi ha scritto la Divina Commedia?',
            options: ['Petrarca', 'Dante Alighieri', 'Boccaccio', 'Machiavelli'],
            correct: 1
        },
        {
            question: 'Quanti continenti ci sono sulla Terra?',
            options: ['5', '6', '7', '8'],
            correct: 2
        },
        {
            question: 'Quale è la montagna più alta del mondo?',
            options: ['K2', 'Everest', 'Kilimanjaro', 'Elbrus'],
            correct: 1
        }
    ],
    memory: [
        { emoji: '🍎', id: 1 }, { emoji: '🍎', id: 1 },
        { emoji: '🍌', id: 2 }, { emoji: '🍌', id: 2 },
        { emoji: '🍊', id: 3 }, { emoji: '🍊', id: 3 },
        { emoji: '🍓', id: 4 }, { emoji: '🍓', id: 4 },
        { emoji: '🍉', id: 5 }, { emoji: '🍉', id: 5 },
        { emoji: '🥝', id: 6 }, { emoji: '🥝', id: 6 },
        { emoji: '🍒', id: 7 }, { emoji: '🍒', id: 7 },
        { emoji: '🍑', id: 8 }, { emoji: '🍑', id: 8 }
    ],
    hangman: [
        { word: 'JAVASCRIPT', hint: 'Linguaggio di programmazione' },
        { word: 'PROGRAMMAZIONE', hint: 'Creazione di codice' },
        { word: 'EDUCAZIONE', hint: 'Istruzione e insegnamento' },
        { word: 'COMPUTER', hint: 'Macchina calcolatrice' },
        { word: 'INTERNET', hint: 'Rete globale' }
    ]
};

// ========== STATE MANAGEMENT ==========
let currentGame = 'home';
let gameState = {
    crossword: {
        answers: [],
        score: 0
    },
    trueFalse: {
        currentQuestion: 0,
        score: 0,
        answered: false
    },
    quiz: {
        currentQuestion: 0,
        score: 0,
        answered: false
    },
    memory: {
        cards: [],
        flipped: [],
        matched: [],
        moves: 0,
        pairs: 0
    },
    hangman: {
        word: '',
        display: '',
        guessed: [],
        wrong: [],
        tries: 6,
        won: false,
        lost: false
    }
};

// ========== NAVIGATION ==========
function switchGame(gameName) {
    // Hide current section
    document.getElementById(currentGame).classList.remove('active');
    
    // Show new section
    currentGame = gameName;
    document.getElementById(currentGame).classList.add('active');
    
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-game="${gameName}"]`).classList.add('active');
    
    // Initialize game if needed
    if (gameName === 'memory') {
        initializeMemory();
    } else if (gameName === 'hangman') {
        initializeHangman();
    } else if (gameName === 'truefalse') {
        loadTrueFalseQuestion();
    } else if (gameName === 'quiz') {
        loadQuizQuestion();
    } else if (gameName === 'crossword') {
        initializeCrossword();
    }
    
    window.scrollTo(0, 0);
}

// ========== CROSSWORD GAME ==========
function initializeCrossword() {
    const grid = gamesData.crossword.grid;
    const gridContainer = document.getElementById('crosswordGrid');
    gridContainer.innerHTML = '';
    
    gameState.crossword.answers = [];
    
    // Create grid
    grid.forEach((row, rowIdx) => {
        row.forEach((cell, colIdx) => {
            const input = document.createElement('input');
            input.type = 'text';
            input.maxLength = '1';
            input.className = 'crossword-cell';
            
            if (cell === null) {
                input.className += ' black';
                input.disabled = true;
            } else {
                input.dataset.row = rowIdx;
                input.dataset.col = colIdx;
                input.dataset.letter = cell;
                gameState.crossword.answers.push({ row: rowIdx, col: colIdx, answer: '' });
            }
            
            gridContainer.appendChild(input);
        });
    });
    
    // Display clues
    const cluesH = document.getElementById('crosswordCluesH');
    const cluesV = document.getElementById('crosswordCluesV');
    cluesH.innerHTML = gamesData.crossword.across
        .map(c => `<div class="clue-item">${c.number}. ${c.clue}</div>`)
        .join('');
    cluesV.innerHTML = gamesData.crossword.down
        .map(c => `<div class="clue-item">${c.number}. ${c.clue}</div>`)
        .join('');
}

function checkCrossword() {
    const inputs = document.querySelectorAll('.crossword-cell:not(.black)');
    let correct = 0;
    let total = 0;
    
    inputs.forEach(input => {
        total++;
        const userAnswer = input.value.toUpperCase();
        const correctAnswer = input.dataset.letter;
        
        if (userAnswer === correctAnswer) {
            correct++;
            input.style.background = '#c8e6c9';
        } else {
            input.style.background = '#ffcdd2';
        }
    });
    
    gameState.crossword.score = correct;
    document.getElementById('crossword-score').textContent = `Risposte corrette: ${correct}/${total}`;
    
    showFeedback('crossword', correct === total);
}

function resetCrossword() {
    initializeCrossword();
    gameState.crossword.score = 0;
    document.getElementById('crossword-score').textContent = 'Risposte corrette: 0';
}

// ========== TRUE/FALSE GAME ==========
function loadTrueFalseQuestion() {
    const q = gameState.trueFalse.currentQuestion;
    const question = gamesData.trueFalse[q];
    
    document.getElementById('truefalse-question').textContent = question.question;
    document.getElementById('truefalse-score').textContent = 'Risposta: -';
    document.getElementById('truefalse-counter').textContent = `Domanda ${q + 1} di ${gamesData.trueFalse.length}`;
    document.getElementById('truefalse-feedback').innerHTML = '';
    
    const buttons = document.querySelectorAll('.true-false-buttons button');
    buttons.forEach(btn => btn.classList.remove('correct', 'incorrect'));
    
    document.getElementById('truefalse-next').style.display = 'none';
    gameState.trueFalse.answered = false;
}

function answerTrueFalse(isTrue) {
    if (gameState.trueFalse.answered) return;
    
    gameState.trueFalse.answered = true;
    const question = gamesData.trueFalse[gameState.trueFalse.currentQuestion];
    const correct = isTrue === question.answer;
    
    const btnTrue = document.querySelector('.btn-true');
    const btnFalse = document.querySelector('.btn-false');
    
    if (isTrue) {
        btnTrue.classList.add(correct ? 'correct' : 'incorrect');
        btnFalse.classList.add(correct ? 'incorrect' : 'correct');
    } else {
        btnFalse.classList.add(correct ? 'correct' : 'incorrect');
        btnTrue.classList.add(correct ? 'incorrect' : 'correct');
    }
    
    if (correct) {
        gameState.trueFalse.score++;
    }
    
    document.getElementById('truefalse-score').textContent = `Risposta: ${correct ? '✓ Corretta' : '✗ Sbagliata'}`;
    document.getElementById('truefalse-feedback').innerHTML = 
        `<div class="feedback ${correct ? 'correct' : 'incorrect'}">
            ${correct ? '✓ Risposta Corretta!' : '✗ Risposta Sbagliata'}
        </div>`;
    
    document.getElementById('truefalse-next').style.display = 'inline-block';
}

function nextTrueFalse() {
    gameState.trueFalse.currentQuestion++;
    
    if (gameState.trueFalse.currentQuestion >= gamesData.trueFalse.length) {
        const finalScore = gameState.trueFalse.score;
        const total = gamesData.trueFalse.length;
        alert(`Quiz finito!\nPunteggio: ${finalScore}/${total}`);
        resetTrueFalse();
        return;
    }
    
    loadTrueFalseQuestion();
}

function resetTrueFalse() {
    gameState.trueFalse.currentQuestion = 0;
    gameState.trueFalse.score = 0;
    gameState.trueFalse.answered = false;
    loadTrueFalseQuestion();
}

// ========== QUIZ GAME ==========
function loadQuizQuestion() {
    const q = gameState.quiz.currentQuestion;
    const question = gamesData.quiz[q];
    
    document.getElementById('quiz-question').textContent = question.question;
    document.getElementById('quiz-counter').textContent = `Domanda ${q + 1} di ${gamesData.quiz.length}`;
    document.getElementById('quiz-score').textContent = `Punteggio: ${gameState.quiz.score}/${gamesData.quiz.length}`;
    document.getElementById('quiz-feedback').innerHTML = '';
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.onclick = () => answerQuiz(idx, question.correct);
        optionsContainer.appendChild(btn);
    });
    
    document.getElementById('quiz-next').style.display = 'none';
    gameState.quiz.answered = false;
}

function answerQuiz(selectedIdx, correctIdx) {
    if (gameState.quiz.answered) return;
    
    gameState.quiz.answered = true;
    const correct = selectedIdx === correctIdx;
    
    if (correct) {
        gameState.quiz.score++;
    }
    
    const buttons = document.querySelectorAll('.quiz-option');
    buttons.forEach((btn, idx) => {
        btn.classList.add('disabled');
        if (idx === correctIdx) {
            btn.classList.add('correct');
        } else if (idx === selectedIdx && !correct) {
            btn.classList.add('incorrect');
        }
    });
    
    document.getElementById('quiz-feedback').innerHTML = 
        `<div class="feedback ${correct ? 'correct' : 'incorrect'}">
            ${correct ? '✓ Risposta Corretta!' : '✗ Risposta Sbagliata'}
        </div>`;
    
    document.getElementById('quiz-score').textContent = `Punteggio: ${gameState.quiz.score}/${gamesData.quiz.length}`;
    document.getElementById('quiz-next').style.display = 'inline-block';
}

function nextQuiz() {
    gameState.quiz.currentQuestion++;
    
    if (gameState.quiz.currentQuestion >= gamesData.quiz.length) {
        const finalScore = gameState.quiz.score;
        const total = gamesData.quiz.length;
        alert(`Quiz finito!\nPunteggio: ${finalScore}/${total}`);
        resetQuiz();
        return;
    }
    
    loadQuizQuestion();
}

function resetQuiz() {
    gameState.quiz.currentQuestion = 0;
    gameState.quiz.score = 0;
    gameState.quiz.answered = false;
    loadQuizQuestion();
}

// ========== MEMORY GAME ==========
function initializeMemory() {
    gameState.memory = {
        cards: [],
        flipped: [],
        matched: [],
        moves: 0,
        pairs: 0
    };
    
    // Shuffle cards
    let cards = [...gamesData.memory];
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    gameState.memory.cards = cards;
    
    const gridContainer = document.getElementById('memoryGrid');
    gridContainer.innerHTML = '';
    
    cards.forEach((card, idx) => {
        const btn = document.createElement('button');
        btn.className = 'memory-card';
        btn.dataset.index = idx;
        btn.dataset.id = card.id;
        btn.textContent = card.emoji;
        btn.onclick = () => flipCard(idx);
        gridContainer.appendChild(btn);
    });
    
    updateMemoryScore();
}

function flipCard(idx) {
    const card = document.querySelector(`[data-index="${idx}"]`);
    
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
    if (gameState.memory.flipped.length === 2) return;
    
    card.classList.add('flipped');
    gameState.memory.flipped.push(idx);
    
    if (gameState.memory.flipped.length === 2) {
        gameState.memory.moves++;
        checkMemoryMatch();
    }
}

function checkMemoryMatch() {
    const [idx1, idx2] = gameState.memory.flipped;
    const id1 = gameState.memory.cards[idx1].id;
    const id2 = gameState.memory.cards[idx2].id;
    
    if (id1 === id2) {
        gameState.memory.matched.push(idx1, idx2);
        gameState.memory.pairs++;
        
        setTimeout(() => {
            document.querySelector(`[data-index="${idx1}"]`).classList.add('matched');
            document.querySelector(`[data-index="${idx2}"]`).classList.add('matched');
            gameState.memory.flipped = [];
            updateMemoryScore();
            
            if (gameState.memory.pairs === gamesData.memory.length / 2) {
                setTimeout(() => {
                    alert(`Complimenti! Hai vinto in ${gameState.memory.moves} mosse!`);
                }, 500);
            }
        }, 600);
    } else {
        setTimeout(() => {
            document.querySelector(`[data-index="${idx1}"]`).classList.remove('flipped');
            document.querySelector(`[data-index="${idx2}"]`).classList.remove('flipped');
            gameState.memory.flipped = [];
            updateMemoryScore();
        }, 1000);
    }
}

function updateMemoryScore() {
    document.getElementById('memory-score').textContent = `Mosse: ${gameState.memory.moves}`;
    document.getElementById('memory-pairs').textContent = `Coppie trovate: ${gameState.memory.pairs}/${gamesData.memory.length / 2}`;
}

function resetMemory() {
    initializeMemory();
}

// ========== HANGMAN GAME ==========
function initializeHangman() {
    const random = Math.floor(Math.random() * gamesData.hangman.length);
    const wordData = gamesData.hangman[random];
    
    gameState.hangman = {
        word: wordData.word,
        hint: wordData.hint,
        display: '_'.repeat(wordData.word.length),
        guessed: [],
        wrong: [],
        tries: 6,
        won: false,
        lost: false
    };
    
    renderHangman();
}

function renderHangman() {
    const { word, display, guessed, wrong, tries } = gameState.hangman;
    
    document.getElementById('hangman-word').textContent = display.split('').join(' ');
    document.getElementById('hangman-tries').textContent = `Tentativi rimasti: ${tries}`;
    
    const lettersContainer = document.getElementById('hangman-letters');
    lettersContainer.innerHTML = '';
    
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    alphabet.forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'hangman-letter';
        btn.textContent = letter;
        
        if (guessed.includes(letter)) {
            btn.classList.add('used', 'correct');
        } else if (wrong.includes(letter)) {
            btn.classList.add('used', 'wrong');
        }
        
        btn.onclick = () => guessLetter(letter);
        btn.disabled = guessed.includes(letter) || wrong.includes(letter) || gameState.hangman.won || gameState.hangman.lost;
        
        lettersContainer.appendChild(btn);
    });
}

function guessLetter(letter) {
    const { word, display } = gameState.hangman;
    
    if (word.includes(letter)) {
        // Correct guess
        gameState.hangman.guessed.push(letter);
        
        let newDisplay = '';
        for (let i = 0; i < word.length; i++) {
            if (gameState.hangman.guessed.includes(word[i])) {
                newDisplay += word[i];
            } else {
                newDisplay += '_';
            }
        }
        gameState.hangman.display = newDisplay;
        
        // Check win
        if (newDisplay === word) {
            gameState.hangman.won = true;
            setTimeout(() => {
                alert(`Complimenti! Hai indovinato la parola: ${word}`);
            }, 300);
        }
    } else {
        // Wrong guess
        gameState.hangman.wrong.push(letter);
        gameState.hangman.tries--;
        
        // Check lose
        if (gameState.hangman.tries <= 0) {
            gameState.hangman.lost = true;
            setTimeout(() => {
                alert(`Hai perso! La parola era: ${word}`);
            }, 300);
        }
    }
    
    renderHangman();
}

function resetHangman() {
    initializeHangman();
}

// ========== UTILITY FUNCTIONS ==========
function showFeedback(game, isCorrect) {
    const feedbackEl = document.getElementById(`${game}-feedback`);
    if (!feedbackEl) return;
    
    const className = isCorrect ? 'correct' : 'incorrect';
    const message = isCorrect ? '✓ Corretto!' : '✗ Sbagliato!';
    
    feedbackEl.innerHTML = `<div class="feedback ${className}">${message}</div>`;
    
    setTimeout(() => {
        feedbackEl.innerHTML = '';
    }, 2000);
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Set up nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchGame(btn.dataset.game);
        });
    });
    
    // Load first game (home)
    switchGame('home');
});

const snakeboard = document.getElementById('snakeboard');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');
const overlay = document.querySelector('.overlay');
const restart = document.querySelector('.restart');
const height = 50;
const width = 50;
const cols = Math.floor(snakeboard.clientWidth / width);
const rows = Math.floor(snakeboard.clientHeight / height);
const box = [];
let IntervelID = null;
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        block.innerText = `${col},${row}`;
        snakeboard.appendChild(block);
        box[`${row},${col}`] = block;
    }
}

let snake = [
    { x: 2, y: 6 }
]

let direction = 'left';

function renderSnake() {
    let head = null;

    box[`${food.x},${food.y}`].classList.add('food');

    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    }
    else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    }
    else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y };
    }
    else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(IntervelID);
        restart.style.display = 'flex';
        return;
    }

    if (head.x == food.x && head.y == food.y) {
        box[`${food.x},${food.y}`].classList.remove('food');
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
        box[`${food.x},${food.y}`].classList.add('food');
        snake.unshift(head);
    }

    snake.forEach(segment => {
        box[`${segment.x},${segment.y}`].classList.remove('fill');
    });

    snake.unshift(head);
    snake.pop();

    snake.forEach(snakepart => {
        box[`${snakepart.x},${snakepart.y}`].classList.add('fill');
    })
}

restartButton.addEventListener('click', restartGame);

function restartGame() {
    box[`${food.x},${food.y}`].classList.remove('food');
    snake.forEach(segment => {
        box[`${segment.x},${segment.y}`].classList.remove('fill');
    });
    restart.style.display = 'none';
    snake = [
        { x: 2, y: 6 }
    ]
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    IntervelID = setInterval(() => {
        renderSnake();
    }, 300);
}


// IntervelID = setInterval(() => {
//     renderSnake();
// }, 300);

addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        direction = 'up';
    }
    else if (e.key === 'ArrowDown') {
        direction = 'down';
    }
    else if (e.key === 'ArrowLeft') {
        direction = 'left';
    }
    else if (e.key === 'ArrowRight') {
        direction = 'right';
    }
});

startButton.addEventListener('click', () => {
    overlay.style.display = 'none';
    IntervelID = setInterval(() => {
        renderSnake();
    }, 300);
});
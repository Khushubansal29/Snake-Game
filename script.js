const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const restartGameModal = document.querySelector('.restart-game');
const restartButton = document.querySelector('.btn-restart');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');


const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = `00:00`;

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerId = null;

let food =  {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

const blocks = [];
let snake = [
    {x:1, y:3},
    // {x:1, y:4},
    // {x:1, y:5}
];

let direction = 'right';

for(let row = 0; row < rows; row++){
    for(let col = 0; col < cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        // block.innerText = `${row}, ${col}`;
        blocks[`${row}-${col}`] = block;
    }
}; 

function render(){

     let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('food');


    if(direction === 'left'){
        head = {x: snake[0].x, y: snake[0].y - 1};
    } else if(direction === 'right'){
        head = {x: snake[0].x, y: snake[0].y + 1};
    } else if(direction === 'up'){
        head = {x: snake[0].x - 1, y: snake[0].y};
    } else if(direction === 'down'){        
        head = {x: snake[0].x + 1, y: snake[0].y};
    }

    //wall collision logic
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){

        clearInterval(intervalId);

        modal.style.display = 'flex';
        startGameModal.style.display = 'none';
        restartGameModal.style.display = 'flex';

        return;
    }


    //food consume logic 
    if(head.x === food.x &&  head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food =  {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        blocks[`${food.x}-${food.y}`].classList.add('food');

        snake.unshift(head);

        score += 10;
        scoreElement.innerText = score;
        if(score > highScore){
            highScore = score;
            localStorage.setItem('highScore', highScoretoString());
            highScoreElement.innerText = highScore;
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    snake.unshift(head);
    snake.pop();

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    })
};

// intervalId = setInterval(() => {
//     render()
// }, 400);

startButton.addEventListener('click', () => {   
    modal.style.display = 'none';
    intervalId = setInterval(() => {
        render()
    }, 300);
    // timerId = setInterval(() => {
    //     let [mins, secs] = time.split(':').map(Number);
    //     secs++;

    //     if(secs === 60){
    //         mins++;
    //         secs = 0;
    //     }   
    //     else{
    //         secs +=1;
    //     }
        
    //     time = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    //     timeElement.innerText = time;
    // }, 1000);

    let minutes = 0;
    let seconds = 0;

    timerId = setInterval(() => {
    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    let minStr = minutes.toString().padStart(2, "0");
    let secStr = seconds.toString().padStart(2, "0");

    timeElement.innerText = `${minStr}:${secStr}`;
}, 1000);
});

restartButton.addEventListener('click', restartGame)

function restartGame(){

    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    score = 0;
    time = `00:00`;

    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display = 'none';
    snake = [
        {x:1, y:3},
    ];
    food =  {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    intervalId = setInterval(() => {render()}, 300);
}




addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft'){
        direction = 'left';
    } else if(e.key === 'ArrowRight'){
        direction = 'right';
    } else if(e.key === 'ArrowUp'){
        direction = 'up';
    } else if(e.key === 'ArrowDown'){
        direction = 'down';
    }
});


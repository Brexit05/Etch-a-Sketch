const container = document.querySelector('#container');
const startBtn = document.querySelector('#boxes');

function divCreate(){
    let name = document.createElement('div')
    return name
}

function colorAllocate() {
    let numC = Math.random();
    let numD = divCreate()
    numD.classList.add('square')
    if (numC < 0.33) {
        numD.style.background = 'red';
    }
    else if (numC < 0.66) {
        numD.style.background = 'blue';
    } 
    else {
        numD.style.background = 'yellow';
    }
    return numD;
}

function loop(number) {
    container.innerHTML = ''
    let squareSize = 960/number;
    if (typeof(number) === 'number' ){
        if (number <= 100 && number > 0) {
            for (let num=0; num < number**2; num = num+ 1) {
                let word = colorAllocate();
                word.style.width = squareSize + 'px';
                word.style.height = squareSize + 'px';
                word.addEventListener('mouseover', function(){word.style.backgroundColor = 'black'});
                word.addEventListener('mouseout', function() { let one = Math.random(); if (one < 0.33) {
                                                                                            word.style.background = 'red';
                                                                                        }
                                                                                        else if (one < 0.66) {
                                                                                            word.style.background = 'blue';
                                                                                        } 
                                                                                        else {
                                                                                            word.style.background = 'yellow';
                                                                                        }})
                container.append(word);
            }
    }
        else {console.log('The number entered must be between 0 and 100') 
                return;
        }}
    else {
        console.log('Your input must be an integer')
        return;
    }
}

function boxesFunction() {
    let answer = Number(prompt('How many squares do you want to play with?'));
    if (answer == null) {
        console.log('You have exited the game')
        return;
    }
    else {
        return loop(answer);
    }

}

function start() {
    startBtn.addEventListener('click', boxesFunction);
}

start();

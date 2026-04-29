const container = document.querySelector('#container')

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
    if (typeof(number) === 'number' ){
        for (let num=0; num < number; num = num+ 1) {
            let word = colorAllocate();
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
    else {
        console.log('Your input must be an integer')
        return;
    }
}

loop(256);

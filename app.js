let secretNumber = 0;
let listSortedNumers = [];
let maxNumbers = 10
console.log(secretNumber);

function asignTextElement(elemento, texto) {
    let htmlElement = document.querySelector(elemento);
    htmlElement.innerHTML = texto;
return;
}

function verifyUserTry() {
    let userNumber = parseInt(document.getElementById('userValue').value);
 
     console.log(tries);
     
   if (secretNumber === userNumber) {
    asignTextElement('p', `You have guessed the number in ${tries} ${(tries === 1)? 'time' : 'times'}`)
  document.getElementById('restart').removeAttribute('disabled')
   
    if (listSortedNumers.length === maxNumbers) {
            asignTextElement('p', '🎉Congrats! All number have been sorted.');
        } 
 }  else {
        //el usuario no acertó
        if (userNumber > secretNumber) {asignTextElement('p', 'The secret number is lower');
        } else {
    asignTextElement('p', 'The secret number is higher');
        }
        tries++;
        cleanBox();
        }  
        return;
    }

    function cleanBox() {
    let valueBox = document.querySelector('#userValue');
    valueBox.value = '';
    }
     
    
function initialConditions() {
        asignTextElement('h1', 'THE SECRET NUMBER GAME');
        asignTextElement('p', `Type a number from 1 to ${maxNumbers}:`);
        secretNumber = createSecretNo();
        tries = 1;
}

function createSecretNo() {
    let generatedNumber = Math.floor(Math.random()*maxNumbers)+1;
    console.log(generatedNumber);
    console.log(listSortedNumers);
    
    if (listSortedNumers.includes(generatedNumber)) {
        return createSecretNo();
    } else{
        listSortedNumers.push(generatedNumber)
        return generatedNumber;
    }
    }
 
function restartGame() {
    //limpiar caja
    cleanBox(); 
    tries = 0;
    //indicra mensaje inicio
    //numero aleatorio generar
    //indicar numeros de intentos
    initialConditions();
    //desabilitar botton new game
    document.querySelector('#restart').setAttribute('disabled',true);
}
initialConditions();

// Exercicio 1
function exercicio1() {
    // faer o execicio1
const numero = Number (prompt("digite um numero"))
const outronumero = Number (prompt("digite outro numero "))
alert(numero + outronumero)

} 

const buttonExercicio1 = document.getElementById("exercicio1")
buttonExercicio1.addEventListener('click', () => { exercicio1() })
// o carinha de escuta - addEventListner



// Exercicio 2
function exercicio2() {
    // e=ntrada
    const horasTrabalhadas = Number(prompt("Digite as horas trabalhadas:"))
    const valorHora = Number(prompt("Digite o valor da hora:"))
    // processamento
    const resultado = valorHora*horasTrabalhadas
    //saida
    alert("Seu salario é: " + resultado)
}

const buttonExercicio2 = document.getElementById("exercicio2")
buttonExercicio2.addEventListener('click', () => { exercicio2() })
// o carinha de escuta - addEventListner

function exercicio3() {

    const peso = Number (prompt("me de o peso de 1 pessoas"))
    const outropeso2 = Number (prompt("me de o peso de 2 pessoas"))
    const outropeso3 = Number (prompt("me de o peso de 3 pessoas"))
    const outropeso4 = Number (prompt("me de o peso de 4 pessoas"))
    const outropeso5 = Number (prompt("me de o peso de 5 pessoas"))
    alert ((peso + outropeso2 + outropeso3 + outropeso4 + outropeso5)/5)
}
// Exercicio 3 
// aqui dentro precisa colocar o exercicio repectivo


const buttonExercicio3 = document.getElementById("exercicio3")
buttonExercicio3 .addEventListener('click', () => { exercicio3io3()})

//Exercicio 4 
function exercicio4 () {
    const temperaturaC = Number (prompt("quero uma temperatura em graus Celsius"))

    const Fahrenheit = (9 * temperaturaC + 160) / 5

    alert(Fahrenheit)
}
   //fazer o exercicicio 4 
   
   const buttonExercicio4 = document.getElementById("exercicio4")
buttonExercicio4 .addEventListener('click', () => { exercicio4()})


function exercicio20 () {
    // faxer o 20
}
const buttonExercicio20 = document.getElementById("exercicio20")
buttonExercicio20.addEventListener('click', () => { exercicio20()})
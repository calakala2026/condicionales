//ejercicio 1//

/*
function verificarNumero (num){

    if (typeof num !== "number" || isNaN(num)) {
        return "error: debes ingresar un numero";
    } 

    if (num > 0) {
        return console.log(`el ${num} es positivo`)
    }
    else if (num < 0) {
        return console.log(`el ${num} es negativo`)
    }
    else {
        return console.log(`el ${num} es cero`)
    }
    
}

verificarNumero("8")
verificarNumero(5)
verificarNumero(0)
verificarNumero(-1)
verificarNumero("O") // una O mayuscula vamos a añadir si un valor recibido es valido
*/

//ejercicio 2//

/*
function puedeVotar (edad) {
    if (edad < 18) {
        return (`no puede votar`)
    }
    
    if (edad >= 18) {
    return (`puede votar`)
    }
}
console.log(puedeVotar(17)) 
*/

//ejercicio 3
/*
function mayorDeDos (num1, num2) {
    if (typeof num1 !== "number" || typeof num2 !== "number" || isNaN(num1) || isNaN(num2)) {
        return "error: debes poner numeros";
    }
    if (num1 > num2) {
        return num1;
    } else if (num1 < num2) {
        return num2;
    } else {
        return "son iguales"; 
    }
}
console.log(mayorDeDos("a", "b"));

console.log(mayorDeDos(9, 9));
*/
//ejercicio 3 con operador condicional ternario

/*
function mayorDeDos(a, b) {
    return a > b ? a : a < b ? b : "son iguales";
}

console.log(mayorDeDos(5, 6));

console.log(mayorDeDos(3, 7));
console.log(mayorDeDos(3, 3));
*/

//ejercicio 4
/*
function esDivisiblePorCinco (num) {
    if (num % 5 === 0) {
        return true;
    } else {
        return false;
    }
}
console.log(esDivisiblePorCinco(18));
console.log(esDivisiblePorCinco(90));
*/
/*
function clasificarNota (num) {
    if (num >= 90) {
        return console.log("excelente");
    }
    if (num < 90 && num >= 70) {
        return console.log("buena");
    }
    if (num < 70 && num >= 50) {
        return console.log("regular");
    }
    if (num < 50) {
        return console.log("cateado");
    }
}
clasificarNota(55)
clasificarNota(45)
clasificarNota(85)
clasificarNota(65)
*/
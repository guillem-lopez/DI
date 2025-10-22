const arrayNums = [10, 9, 7]; //el array original no se modifican.
let resultado = [];

//Una manera: con bucle for
for (let i = 0; i < arrayNums.length; i++) {
  resultado.push(arrayNums[i] * 2);
}
console.log(resultado);

//Otra manera: con función map
let resultadoMap = []; //a diferencia de const, primero creo la variable vacía y luego reasignaré con map. Con const todo en una misma línea.
resultadoMap = arrayNums.map((unElementoArray) => unElementoArray * 2); //cuando hay 1 parámetro, los () pe. (unElementoArray) son opcionales.
//.map devuelve un nuevo array con la transformación en cuestión.
console.log(resultadoMap);


// Ejercicio con .map: array de números que se dividan entre 5
const arrayDivNums = [5, 10, 15];
const divsMap = arrayDivNums.map((numArray) => numArray / 5); //cuando hay 1 parámetro, los () pe. (numArray) son opcionales.
console.log(divsMap); // [1, 2, 3]


//ejercicio con .map: array de nombres. Poner una exclamación al final de cada uno.
//Ejercicio con .map: array de números. Cada número al cuadrado con .map


//.filter, recurre al true/false.
const numeros = [1, 2, 3, 4, 5, 6];
const pares = numeros.filter((num) => num % 2 === 0);
console.log(pares);

//mayores de...
const totalNumeros = [1, 2, 3, 4, 5, 6];
const mayores = numeros.filter((num) => num > 5);
console.log(mayores);

//devuelve posiciones impares (recordar que empieza en posicion 0)
const numeros2 = [1, 2, 3, 4, 5, 6];
const posImpar = numeros2.filter((num, posicion) => posicion % 2 !== 0); //num no es leída pero es necesaria.
console.log(posImpar);

//array for-each
const fruits = ["poma", "pera", "plàtan"];
fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});

//cada número multiplicado por 3
const numeros3 = [2, 4, 6];
numeros3.forEach((numero, index) => {
  console.log(numero * 3);
});


//Mostra en pantalla "Hola, NOM" per a cada nom de ["Anna", "Joan", "Maria"].
const nombres = ["Anna", "Joan", "Maria"];
nombres.forEach((nombre, index) => {
  console.log("Hola, " + nombre);
})

//Calcula la suma dels números [5, 10, 15] amb .forEach()
const numeros4 = [5, 10, 15];
let suma = 0;
numeros4.forEach((numero) => {
  suma += numero;
});
console.log("La suma es:", suma);





//Executeu este codi i mireu el que mostra per consola

let dies = ["Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte", "Diumenge"];
function paraCada(array, accio) { //parámetro 1 y parámetro 2 de una función tradicional.
    for (let i = 0; i < array.length; i++) {
        accio(array[i]); //en cada iteración se llama a accio pasando el elemento actual (array[i]), esto al final acaba siendo console.log(array[i])
        //para cada elemento del array, una acción
    }
}
paraCada(dies, console.log); // función: paraCada(array, accio) donde el primer parámetro es el array, y el segundo console.log como acción.
/*Llama a paraCada, que:

Recorre el array dies.

Ejecuta console.log para cada elemento.*/



//Modifiqueu-lo per a que faça el mateix utilitzant una funció fletxa (=>)
console.log("----------------------------------");
const paraCada2 = (array, accio) => {
    for (let i = 0; i < array.length; i++) {
        accio(array[i]);
    }
}
paraCada2(dies, console.log);

//Modifiqueu el codi per a que faça el mateix utilitzant el mètode forEach()
console.log("----------------------------------");
const paraCada3 = (array, accio) => {
    array.forEach((unElementArray) => accio(unElementArray)); //estructura for-each
}
paraCada3(dies, console.log);


// Que cree un altre array on calcule el numero de caracters de cada dia de la setmana
// ex: numCar=[7,7,8,6,9,8,8] 
// i després que mostre el contingut dels dos arrays de la següent manera:
// Dilluns: 7
// Dimarts: 7
// Dimecres: 8
// ...

console.log("----------------------------------");

// Array! Lista de días de la semana (en catalán)
let diasSemana = ["Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte", "Diumenge"];

// Función! que recibe un array de palabras y devuelve un array con su número de letras
const contarLetrasPorPalabra = (listaDePalabras) => //parámetro que recibe una lista de palabras.
    listaDePalabras.map((palabra) => palabra.length);

// Aplicamos la función al array (los días de la semana)
const letrasPorDia = contarLetrasPorPalabra(diasSemana);

// Mostramos cada día junto a la cantidad de letras que tiene
diasSemana.forEach((elemento, indice) => {
    console.log(elemento + ": " + letrasPorDia[indice]);
});

/*
Ejemplo de la primera iteración:

elemento = "Dilluns"

indice = 0

letrasPorDia[0] = 7

Resultado: "Dilluns: 7"

*/


//Mostra els dies que ténen més de 7 caracters (filter)
console.log("----------------------------------");

const diesMajor7caracters = dias.filter((unDia) => unDia.length > 7);
console.log(diesMajor7caracters);
let megaString = "";
diesMajor7caracters.forEach(unElement => megaString += unElement);
console.log(megaString);


console.log("----------------------------------");
/* Ara volem fer el mateix, però que ens torne un String amb els dies que ténen més de 7 caracters */
/* reduce */
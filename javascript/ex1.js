const arrayPrueba = [1, 2, 3, 4];
//"const" para inicializar variables cuyo valor no puede ser reasignado. (Constante)
//"let" guarda un valor que sí cambiará (contador, acumulador, etc.)

let resultado = [];

//función flecha con un parámetro (=>), las flechas significan "recibirá un parámetro". Se declaran antes de utilizarse
// Ejemplo (le cambio el nombre para ver que devuelve lo mismo):
const sumaUn = (unElementoArray) => unElementoArray + 1


const max = (a, b, c) => {
    let unMax = Math.max(a, b); //calcula el máximo entre a y b
    return Math.max(unMax, c); //calcula el máximo entre unMax y c
    // return es lo que le devuelve y se guarda la función max.

} //pones corchetes para varias instrucciones, que requieren siempre un return

console.log(" El máximo es: " + max(5, 2, 9)); //metes los parámetros que resolverá dicha función.


const saluda = () => console.log("Bienvenidos a segundo de DAM"); //función flecha sin parámetros
saluda();



for (let i = 0; i < arrayPrueba.length; i++) {
    resultado[i] = sumaUn(arrayPrueba[i]);
}

console.log(resultado);


function sumaUno(unElementoArray) {
    return unElementoArray + 1;
} //hace lo mismo que la función flecha.


const nombres = ['Manel', 'Guillem', 'Miguel'];
const nuevo_array = nombres.map((unNombre, pos, nombres) => {
    // què fer amb cada element
}
);
//Paréntesis: unNombre o como quiera llamarlo, pos y nombres son opcionales
array.map((element, index, array) => {
    // què fer amb cada element
});



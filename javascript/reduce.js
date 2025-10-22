//filter para quedarme con los pares de [1,2,3,4,5,6]
const numeros = [1, 2, 3, 4, 5, 6];
const pares = numeros.filter((num) => num % 2 === 0);
console.log(pares);


//filter para encontrar las palabras más largas de 3 letras ["sol", "pluja", "mar"]
// filter para encontrar las palabras de más de 3 letras ["sol", "pluja", "mar"]
const palabras = ["sol", "pluja", "mar"];
const palabrasMasTresLetras = palabras.filter(unDia => unDia.length > 3);
console.log(palabrasMasTresLetras); // ["pluja"]

let megaString = "";
palabrasMasTresLetras.forEach(unElement => megaString += unElement);
console.log(megaString); // "pluja"



//reduce para multiplicar [2,3,4]
const nums = [2, 3, 4];
const mult = nums.reduce((acc, num) => { //acc o se le puede poner el nombre que quiera a cada cosa.
  return acc * num;
}, 1); //esto es el número con el cual inicializas. Si pongo 0, multiplica por 0 y todo saldrá 0. El correcto es el de abajo.
console.log(mult); //24


// reduce para concatenar
const palabrasConcatenar = ['Hola', 'món'];
const concat = palabrasConcatenar.reduce((acc, pal) => {
  return acc + pal;
}, ""); //pongo esto para que sea un string vacío.
console.log(concat); // "Holamón"


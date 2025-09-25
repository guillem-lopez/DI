//A partir d'un array de numeros, mostra la suma de tots ells
let array1 = [1, 2, 3, 4, 5, 6, 7, 8, 9]; //let puedes reasignar el valor entero y const no. 
const suma = array1.reduce((acc, num) => { //El bucle lo hace internamente .reduce(), hace iteraciones. acc -> valor -> return ->acc, valor, etc.
    //reduce para REDUCIR todos los elementos de un array a uno solo.

    /*  acumulador → guarda el resultado parcial en cada paso.
        valorActual → el elemento que se está procesando.
        índice (opcional) → la posición del elemento.*/

    return acc + num;
}, 0);
console.log(suma);
//45

//A partir d'un array d'strings i numeros, mostra un string que els continga tots
let array2 = ['a', 1, 'b', 2, 'c', 3];
const concat = array2.reduce((acc, pal) => {
    return acc + pal;
}, "");
console.log(concat);
// a1b2c3

/*Si no das valor inicial, el tipo del primer elemento del array define el tipo de acc.
Si das valor inicial (0, "", {}, [], etc.), 
entonces defines explícitamente qué tipo será el acumulador.*/


// A partir d'un array de dies, em torne un OBJECTE amb tants atributs com dies i la posició de cada dia
// És a dir per a l'array ['dilluns', 'dimarts', 'dimecres'] 
// torne un OBJECTE {dilluns:0, dimarts:1, dimecres:2}
let dies = ['dilluns', 'dimarts', 'dimecres'];

console.log(dies.reduce((nouObjecte, dia, pos) => {
    nouObjecte[dia] = pos;
    return nouObjecte;
}, {}));

//explicación:

//acumulador → en tu caso se llama nouObjecte.
//valorActual → en tu caso es dia.
//índice → en tu caso es pos.
//valorInicial → en tu caso {}, un objeto vacío.

//nouObjecte[dia] = pos;
//Crea una propiedad en el objeto donde la clave es el nombre del día ('dilluns', 'dimarts'...) y 
// el valor es la posición en el array (0, 1, 2).
//return nouObjecte;
//Devuelve el acumulador actualizado para la siguiente vuelta.

//--------------------------------------------------------------------------------------------

//A partir d'un array amb objectes Musics (nom i instrument que toca)
//Que torne un array amb els noms de tots els components
// [ 'Joan', 'Pep', 'Vicent Lloret', 'Ariadna', 'Guillem' ]
let musics = [
    { 'nom': 'Joan', 'instrument': 'vocal' },
    { 'nom': 'Pep', 'instrument': 'guitarra' },
    { 'nom': 'Vicent Lloret', 'instrument': 'guitarra' },
    { 'nom': 'Ariadna', 'instrument': 'bateria' },
    { 'nom': 'Guillem', 'instrument': 'baix' }
]

let arrayNomsMusics = [];
musics.forEach((unMusic) => arrayNomsMusics.push(unMusic.nom));
console.log(arrayNomsMusics);

/*.forEach recorre el array y ejecuta la función para cada elemento.
unMusic → cada elemento del array, no es acumulador como en .reduce().
push → hace el trabajo de añadir la propiedad nom al nuevo array.*/

//[] para crear arrays vacío; {} para objectos vacíos.

//Ara feu-ho utilitzant map()
console.log(musics.map((unMusic) => unMusic.nom));


//Ara que torne un array només amb els noms del musics que toquen la guitarra
//['Pep', 'Vicent Lloret']
console.log(musics.map((unMusic) => unMusic))
console.log(
    musics
        .filter(m => m.instrument === 'guitarra') //m es el nombre que se le da a cada caja que contiene el nombre e 
        // instrumento. Luego, .nom o .instrument porque en el array pone nom o instrument. Los seleccionas así.
        /* Recorre todo el array. Para cada elemento m, comprueba la condición m.instrument === 'guitarra'.
        Solo los que cumplen la condición se quedan en el nuevo array.*/
        .map(m => m.nom) //Toma un objeto m. Devuelve solo el valor de su propiedad nom.
);


//Amb reduce
//['Pep', 'Vicent Lloret']
//----------------------------------------------------------------------------------

const users = [
    {
        id: 1,
        name: "Jonathon Haley",
        username: "Monte.Weber2",
        email: "Daphne43@yahoo.com",
        phone: "1-563-675-1857 x11708",
        website: "carmela.net",
        password: "hashed_password"
    },
    {
        id: 2,
        name: "Dean John",
        username: "dd.1",
        email: "deno@google.com",
        phone: "1-123-543-1857 123212",
        website: "dd.net",
        password: "Dean_hashed_password"
    }]

//Que torne un array d'objectes amb l'email, el tel i la web

const result = users.map(user => ({
    email: user.email,
    phone: user.phone,
    website: user.website
}));

console.log(result);

//o también...
const contactInfo = users.map(({ email, website, phone }) => ({ email, website, phone })) //contruyes un objeto (el paréntesis va justo después del map) y coges los elementos que te interesan.
console.log(contactInfo);


[
    {
        email: 'Daphne43@yahoo.com',
        website: 'carmela.net',
        phone: '1-563-675-1857 x11708'
    },
    {
        email: 'deno@google.com',
        website: 'dd.net',
        phone: '1-123-543-1857 123212'
    }
]


//-----------------------------------------------------
//A partir d'un arrar de comandes com el proporcionat
let comandes = [
    {
        client: {
            nom: "Manel Viel"
        },
        productes: [
            {
                id: 1,
                nom: "Taronges"
            }, {
                id: 2,
                nom: "Pomes"
            }
        ]
    }, {
        client: {
            nom: "Joan Mi"
        },
        productes: [
            {
                id: 3,
                nom: "Peres"
            }, {
                id: 2,
                nom: "Pomes"
            }
        ]
    }, {
        client: {
            nom: "Tomas Marin"
        },
        productes: [
            {
                id: 4,
                nom: "Freses"
            }, {
                id: 2,
                nom: "Peres"
            }, {
                id: 1,
                nom: "Platans"
            }
        ]
    }
]

// tornar un array anomenat llistat de comandes, on cada element siga un array d'objectes on
// aparega només el client i el producte de la seua comanda.
// Exemple:

//llistatDeComandes => [
//    [
//        { client: 'Manel Viel', productes: 'Taronges' },
//        { client: 'Manel Viel', productes: 'Pomes' }
//    ],
//    [
//        { client: 'Joan Mi', productes: 'Peres' },
//         { client: 'Joan Mi', productes: 'Pomes' }
//     ],
//     [
//         { client: 'Tomas Marin', productes: 'Freses' },
//         { client: 'Tomas Marin', productes: 'Peres' },
//         { client: 'Tomas Marin', productes: 'Platans' }
//     ]
// ]

let llistatDeComandes = comandes.map((elem) => {
    return comandes.productes.map((producto) => {
        return {
            cliente: elem.client.nom,
            productes: producto.nom
        }
    })
})


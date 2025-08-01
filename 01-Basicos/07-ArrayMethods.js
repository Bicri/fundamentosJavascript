//for-in -> Itera sobre las claves de un objeto {}
console.log("-------- For in --------");
const obj = {
    propiedad1: "Hola",
    propiedad2: "como",
    propiedad3: "estas",
    propiedad4: "tu?",
}

for (const key in obj) {
    console.log(`[${key}] : ${obj[key]}`)
}

//for-of --> Itera sobre los valores de objetos iterables (arrays, strings)
console.log("\n\n-------- For of --------");
const arr = [1,2,3,4,5,6,7,8]

for (const value of arr) {
    console.log(value)
}

//foreach --> mutable (editan los valores o referencias)
console.log("\n\n-------- foreach --------");

const arrForeach = ["A","B","C","D","E"]

arrForeach.forEach((elemento, i) => {
    if(i == 2) elemento = "Z"
    console.log(elemento)
})

console.log(arrForeach);

//map --> inmutable (no modifican los valores, entregan un nuevo arreglo)
console.log("\n\n-------- map --------");

const arrMap = ["A","B","C","D","E"]

const arrMapResultado2 = arrMap.map((elemento, i) => {
    if(i == 2) elemento = "Z"
    console.log(elemento)

    return elemento;
})

console.log({arrMap, arrMapResultado2});

//filter --> Inmutable (entrega un nuevo array) (Where en linq)
const numeros = [1,2,3,4,5,5,6,7,8,9,10];
const pares = numeros.filter(n => n % 2 === 0);
console.log(`\n\n---- Filter: ${pares}`)

//silce --> Inmutable (entrega un nuevo array)
//Extrae una parte del array
const numerosSlice = [1,2,3,4,5,5,6,7,8,9,10];
const subArray = numerosSlice.slice(0, 4);
console.log(`\n\n---- Slice: ${subArray}`)

//concat --> Inmutable
//Une dos arrays
const arr1 = ['A', 'B'];
const arr2 = ['C', 'D'];
const combinado = arr2.concat(arr1);
console.log(`\n\n---- Concat: ${combinado}`)

//Reduce --> Inmutable
//Acumulador (Reduce el valor a un solo valor)
const numReduce = [1,2,3,4,5]
const sumatoria = numReduce.reduce((acumulador, n) => acumulador + n,0)
console.log(`\n\n---- Reduce: ${sumatoria}`)

//Find --> Inmutable (First o FirsOrDefault en linq)
//Encuentra el primer elemento que cumple una condición
const numerosFind = [10,20,30,40,50]
const encontrado = numerosFind.find(n => n > 15);
console.log(`\n\n---- Find: ${encontrado}`)

//FindIndex --> Inmutable
//Encuentra el primer elemento que cumple una condición
const numerosFindIndex = [10,20,30,40,50]
const encontradoIndex = numerosFindIndex.findIndex(n => n > 15);
console.log(`\n\n---- FindIndex: ${encontradoIndex}`)

//Every --> Inmutable
//Verifica que se cumpla una condición en todo el array
const arrEvery = [10,20,30,40,50];
const esMultiplo10 = arrEvery.every(n => n % 10 === 0);
console.log(`\n\n---- Every: ${esMultiplo10}`)

//Some --> Inmutable (Any)
//Verifica que al menos un elemento cumpla la condicion
const arrSome = [10,21,32,44,55];
const esMultiplo10_ = arrSome.some(n => n % 10 === 0);
console.log(`\n\n---- Some: ${esMultiplo10_}`)

//Includes --> Inmutable  (contains)
//verifica si un elemento específico existe dentro del array
const frutas = ["manzana", "pera", "uva"];
const buscar = "pera";
const existeFruta = frutas.includes(buscar);
console.log(`\n\n---- Includes: ${existeFruta}`)


//MUTABLES - modifican el array original
const arrayMutable = [1,2,3,4,5,6,7]

//Push --> Agrega al final
arrayMutable.push(0);
console.log(`\n\n---- Push: ${arrayMutable}`)

//POP --> Elimina al final
arrayMutable.pop();
console.log(`\n\n---- Pop: ${arrayMutable}`)

//Shift --> Elimina el primer elemento
arrayMutable.shift();
console.log(`\n\n---- Shift: ${arrayMutable}`)

//Unshift --> Agrega al inicio
arrayMutable.unshift(80, 90);
console.log(`\n\n---- Unshift: ${arrayMutable}`)

//Sort --> Ordena los elementos
const arrSort = ["B", "C", "A"]
arrSort.sort();
console.log(`\n\n---- Sort ASC: ${arrSort}`)


/*
Si el resultado es negativo (< 0), a se coloca antes que b.
Si el resultado es positivo (> 0), b se coloca antes que a.
Si el resultado es cero (0), el orden no cambia
*/
arrayMutable.sort((elemento1, elemento2) => elemento2 - elemento1);
console.log(`\n\n---- Sort DESC: ${arrayMutable}`);

arrayMutable.sort();
console.log(`\n\n---- Sort ASC: ${arrayMutable}`);

//Reverse --> Invierte el orden
const arrReverse = [1, "B", true];
arrReverse.reverse();
console.log(`\n\n---- Reverse: ${arrReverse}`);

//SPLICE --> Eliminar, Agregar, Remplazo
let indiceInicio = 0, cantidadEliminar = 0;
let frutasSplice = ["manzana", "pera", "uva", "banana", "fresa"]
// array.splice(inicio, cantidadEliminar, ...args)

//ELIMINACION
indiceInicio = 1;
cantidadEliminar = 3;
frutasSplice.splice(indiceInicio, cantidadEliminar);

console.log(`\n\n---- Splice (eliminar): ${frutasSplice}`);


//AGREGAR
frutasSplice = ["manzana", "pera", "uva", "banana", "fresa"];
indiceInicio = 2;
cantidadEliminar = 0;
let papaya = "papaya", cereza = "cereza", pinia = "piña", naranja = "naranja";

frutasSplice.splice(indiceInicio, cantidadEliminar, papaya, cereza, pinia, naranja);
console.log(`\n\n---- Splice (add): ${frutasSplice}`);

//REMPLAZO
frutasSplice = ["manzana", "pera", "uva", "banana", "fresa"];
indiceInicio = 1;
cantidadEliminar = 1;
let mandarina = "mandarina";
//let guayaba = "guayaba";

frutasSplice.splice(indiceInicio, cantidadEliminar, mandarina);
//frutasSplice.splice(indiceInicio, cantidadEliminar, mandarina, guayaba); //Remplaza y agrega
console.log(`\n\n---- Splice (remplazo): ${frutasSplice}`);


//FILL --> Rellena (sobrescribe agrega)
// arr.fill(valor, inicio? = 0, fin? = length
let inicio = 0, fin = 0;

let abecedario = ["A", "B", "C", "D", "E", "F", "G", "H"]; //abecedario.length --> 8
abecedario.fill("X");
console.log(`\n\n---- fill (rellenando): ${abecedario}. Length: ${abecedario.length}`);

abecedario = ["A", "B", "C", "D", "E", "F", "G", "H"]; //abecedario.length --> 8
inicio = 2;
abecedario.fill("Y", inicio);
console.log(`\n\n---- fill: ${abecedario}. Length: ${abecedario.length}`);

abecedario = ["A", "B", "C", "D", "E", "F", "G", "H"]; //abecedario.length --> 8
inicio = 2;
fin = 4;
abecedario.fill("Z", inicio, fin);
console.log(`\n\n---- fill: ${abecedario}. Length: ${abecedario.length}`);

abecedario = ["A", "B", "C", "D", "E", "F", "G", "H"]; //abecedario.length --> 8
inicio = abecedario.length;
fin = inicio + 3;
abecedario.fill("J", inicio, fin);
console.log(`\n\n---- fill (not working): ${abecedario}. Length: ${abecedario.length}`);








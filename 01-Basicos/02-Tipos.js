const boleano = true;
const nulo = null;
const indefinido = undefined;

const numero = 10; //bigint
const numeroNaN = NaN;
const cadena = "10";
//symbol

const arrays = [1, "1", true];
const objetos = {
    propiedad1: 1,
    propiedad2: "Hola"
}

function funcionFalsyTruly(valor){
    if(valor) console.log(`Es truly: ${valor}`);

    if(!valor) console.log(`Es falsy: ${valor}`);
}

console.log("-------- Valores ----------")
console.log(boleano);
console.log(nulo);
console.log(indefinido);
console.log(numero);
console.log(numeroNaN);
console.log(cadena);
console.log(arrays);
console.log(objetos);
console.log(funcionFalsyTruly);

console.log("-------- Tipos ----------")
console.log(typeof(boleano));
console.log(typeof(nulo));
console.log(typeof(indefinido));
console.log(typeof(numero));
console.log(typeof(numeroNaN));
console.log(typeof(cadena));
console.log(typeof(arrays));
console.log(typeof(objetos));
console.log(typeof(funcionFalsyTruly));

console.log("-------- Falsy - Truly ----------")
//Comparacion
if(numero == cadena) console.log("son iguales con: ==");
if(numero === cadena) console.log("son iguales con: ===");

if(numero != cadena) console.log("son diferentes con: !=");
if(numero !== cadena) console.log("son diferentes con: !==");


console.log("-------- Falsy");
const falso = false;
const cero = 0;
const vacio = "";
const esNulo = null;
const esUndefined = undefined;
const not_a_number = NaN;
funcionFalsyTruly(not_a_number)


console.log("-------- Truly");
const verdadero = true;
const numeroReal = -1;
const unaCadena = "soy cadena";
const arr = [];
const obj = {};
funcionFalsyTruly(obj)

var variable1 = "variable 1";

const variable2 = "variable 2";
//variable2 = "otro";

let variable3 = "variable 3";

var variable1 = "variable 1 re declarada";

console.log( {
    variable1,
    variable2,
    variable3
})

console.log("-------- Ambito de funcion ----------")
var j = 1;
function ambitoFuncion() {

    for(var j = 2; j<=10; j++)
    {
        console.log(j);
    }

    console.log(`Final ${j}`);
}
ambitoFuncion();

console.log("-------- Ambito de bloque ----------")
let i = 1;
function ambitoBloque() {

    for(let i = 2; i<=10; i++)
    {
        console.log(i);
    }

    console.log(`Final ${i}`);
}
ambitoBloque();


console.log("\n\n-------- Valor vs Referencia ----------")
let a = "A";
let b = a;
a = "Z";
console.log(`Paso por valor: A:${a} - B:${b}`);

let obj1 = { nombre: "Juan" };
let obj2 = obj1;  // Se copia la referencia, no el valor

console.log("Paso por referencia:")
console.log(obj1.nombre); // "Pedro"
console.log(obj2.nombre);

obj2.nombre = "Pedro";  // Modificamos obj2, pero también afecta a obj1

console.log("Paso por referencia:")
console.log(obj1.nombre); // "Pedro"
console.log(obj2.nombre); // "Pedro" (ambos apuntan al mismo objeto)


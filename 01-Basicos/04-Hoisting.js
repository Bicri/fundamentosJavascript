console.log(`con var: ${conVar}`); // Salida: undefined
var conVar = 10;
console.log(`con var: ${conVar}`); // Salida: 10



/*
console.log(`con let: ${conLet}`); // Salida: ReferenceError
let conLet = 10;
console.log(`con let: ${conLet}`);

console.log(`con const ${conConst}`); // Salida: ReferenceError
const conConst = 10;
console.log(`con const ${conConst}`);
*/


//Primero se manda llamar antes de declararla
miFuncion(); // Salida: "Hola"

function miFuncion() { //declaration function
  console.log("Llamada de funcion");
}

/*
miExpressionFuncion();
const miExpressionFuncion = miFuncion; //expression function
*/

miArrowFunction();
const miArrowFunction = () => {
    console.log("Llamada de arrow funcion");
}
console.log(typeof(null))

/*
//IEEE 754: NaN no es igual a ningún valor, ni siquiera a sí mismo.
//“Esto no es un número… y no sé si ese otro tampoco-numero es igual, porque no son números.”
console.log(NaN === NaN)
console.log(Object.is(NaN, NaN))

//"abc" no es el valor NaN en sí, es solo una string inválida para conversión numérica
console.log(isNaN("abc")) // true
console.log(Number.isNaN("abc")) // false (correcto)


const entrada = "123abc";
const convertido = Number(entrada);

if (Number.isNaN(convertido)) {
  console.log("No es un número válido");
} else {
  console.log("Es un número:", convertido);
}


//Coercion
console.log([] == false)    // true
console.log("" == 0)      // true
console.log(null == undefined) // true
console.log([1] == true)    // true


function ejemplo(a, b) {
  arguments[0] = 99;
  console.log(a); // 99 (no 1)
}
ejemplo(1, 2);

*/

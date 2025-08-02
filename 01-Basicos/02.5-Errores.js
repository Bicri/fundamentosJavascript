console.log(typeof(null))

console.log(NaN === NaN)
console.log(isNaN("abc")) // true
console.log(Number.isNaN("abc")) // false (correcto)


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




import {miFuncion, miFuncion2} from "./clousure.js"

const {objeto, onModifiedObject} = miFuncion();

console.log("Objeto original:")
console.log(objeto)

console.log("\n\nModificacion con funcion:");
onModifiedObject("edad", 30);
console.log(objeto);

console.log("\n\nModificacion con variable importada:");
objeto.nombre = "Bicri";
console.log(objeto);


console.log("\n\n\n ------------- Ejemplo con suma")
const { sumar1, getValue } = miFuncion2();
console.log(sumar1())
console.log(sumar1())
console.log(sumar1())
console.log(sumar1())
console.log(getValue())













/**
 * Currying: transformar una función que toma múltiples argumentos, en una secuencia de funciones que toman uno solo.
            Ejemplo sin currying:

                    function suma(a, b) {
                        return a + b;
                    }

                    suma(2, 3); // 5 

            Ejemplo con currying:

                    function curriedSuma(a) {
                        return function(b) {
                            return a + b;
                        };
                    }

                    curriedSuma(2)(3); // 5

        PERMITE CREAR FUNCIONES REUTILIZABLES MAS ESPECIFICAS:
        const sumar5 = curriedSuma(5);
        sumar5(10); // 15
    
 *  Partial: Consiste en fijar algunos argumentos de una función, devolviendo una nueva función que espera el resto.

        function multiplicar(a, b, c) {
            return a * b * c;
        }

        function parcialMultiplicar(a, b) {
            return function(c) {
                return multiplicar(a, b, c);
            };
        }

        const multiplicarPor2y3 = parcialMultiplicar(2, 3);
        multiplicarPor2y3(4); // 24

 *  Composition: compones varias funciones pequeñas en una sola más grande. La salida de una función es la entrada de otra, como en una cadena
                f(g(h(x))) 

        const toUpper = (str) => str.toUpperCase();
        const exclam = (str) => str + "!";
        const greet = (str) => "Hola " + str;

        function compose(f, g, h) {
            return function(x) {
                return f(g(h(x)));
            };
        }

        const saludo = compose(exclam, toUpper, greet);
        saludo("isaac"); // "HOLA ISAAC!" 
 */
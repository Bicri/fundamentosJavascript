
//Declaracion de funcion (function declarations) --> forma clasica --> Hoisting
// Expresion de funcion (function expressions) --> la función se asigna a una variable --> No hoisting

function sumaDeclaration(a, b) {
    return a + b;
}

const sumaExpression = sumaDeclaration;

const sumaArrow = (a, b) => {
    return a + b;
}

const sumaArrow2 = (a, b) => a + b;

const unparam = a => a;

const prueba = {
    id: 1,
    name: "hola"
}

const unObjt = a => ({a});

//Ejemplo con this
const objeto = {
    valor1: 10,
    valor2: 1,
    metodoDeclaration: function(){
        return sumaExpression(this.valor1, this.valor2)
    },
    metodoArrow: () => {
        return sumaArrow(this.valor1, this.valor2)
    },
    metodoArrow2: () => sumaArrow2(this.valor1, this.valor2),
    thisExpression: function () { console.log(this) },
    thisArrow: () => console.log(this)
}

console.log("-------- Objeto global this");
console.log(this);
console.log("-------- Expression this");
objeto.thisExpression();
console.log("-------- Expression arrow");
objeto.thisArrow();
console.log("-------- Expression suma");
console.log(objeto.metodoDeclaration());
console.log("-------- Arrow suma");
console.log(objeto.metodoArrow());
console.log(objeto.metodoArrow2());
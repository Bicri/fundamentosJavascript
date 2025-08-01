
console.log("------------- Arreglos -------------")
const unArreglo = [1,2,3,4,5,6,7,8,9,10];

const otroArreglo = [...unArreglo]; //Shallow copy
const [uno, dos, ...resto] = unArreglo;

console.log(otroArreglo);
console.log({uno, dos, resto});

console.log("\n------------- objetos -------------")
let obj = {
    propiedad1: "propiedad1",
    propiedad2: "propiedad2",
    propiedad3: "propiedad3",
    propiedad4: "propiedad4",
    propiedad5: "propiedad5",
}

const otroObjeto = {...obj}; //shallow copy
const {propiedad1, propiedad3, ...restoObj} = obj;

console.log(otroObjeto);
console.log({propiedad1, propiedad3, restoObj});


obj = {
    ...obj,
    propiedad1: "Solo propiedad1 modificada",
}
console.log(obj);

console.log("\n------------- Funciones -------------")

function sumatoria(...args)
{
    let total = 0;
    for (let arg of args) {
        total += arg;
    }
    return total;
}
console.log(sumatoria(1,2,3,4,5));

//Inmutable
console.log("\n------------- Deep copy -------------");
// Objeto original
const objetoOriginal = {
    nombre: "Juan",
    direccion: {
        calle: "Calle Principal",
        numero: 123,
    },
};


//Deep
const clonedObject = JSON.parse(JSON.stringify(objetoOriginal));

// shallow (clonacion superficial)
const shallowCopyObj = { ...objetoOriginal };

// Modificación de una propiedad anidada en el objeto shallow
shallowCopyObj.direccion.calle = "Dirección modificada";

// Imprimir los objetos para ver los resultados
console.log("Objeto original:", objetoOriginal);
console.log("Objeto clonado:", clonedObject);
console.log("Shallow copy:", shallowCopyObj);
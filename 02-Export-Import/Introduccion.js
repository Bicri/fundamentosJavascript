import {variable1, fecha as hoy} from "./Introduccion/variables.js";
// import * as todo from "./Introduccion/funciones.js"
import {clearStorage, getStorage, insertStorage, dateToString} from "./Introduccion/funciones.js"
import HacerAlgo from "./Introduccion/exportDefault.js";

console.log({
    variable1,
    hoy
})

// const convertida = todo.dateToString(hoy);
const convertida = dateToString(hoy);
console.log(convertida);

const key = "fechaHoy";

insertStorage(key, convertida);

console.log( getStorage(key) );

HacerAlgo();

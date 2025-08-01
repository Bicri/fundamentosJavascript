import {variable1, fecha as hoy, dateToString, insertStorage, getStorage, HacerAlgo} from "./archivosBarrel/index.js"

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
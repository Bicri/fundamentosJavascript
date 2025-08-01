/*
const miPromesa2 = (parametro) => new Promise( (resolve, reject) => {
    //convertir a numero
    const numero = Number(parametro);

    if(isNaN(numero) || parametro === "")
        reject(`El valor '${parametro}' no es un numero`);
    else
        resolve(numero);
})


miPromesa2(valor)
    .then( (resp) => {
        console.log(resp);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => console.log("Finally"))
*/



function miPromesa(parametro) {
    return new Promise( (resolve, reject) => {

        //convertir a numero
        const numero = Number(parametro);

        if(isNaN(numero) || parametro === "")
            reject(`El valor '${parametro}' no es un numero`);
        else
            resolve(numero);
    })
}

const valor = "12"
miPromesa(valor)
    .then( (resp) => {
        console.log(resp);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => console.log("Finally"))

console.log("Paso 2");



/*
//Convertir el settimeout a promises
const task1 = value => value + 1; 
const task2 = value => value * 10; 
const task3 = value => value - 5;

const ejecutarTarea = (callback, value) => new Promise( 
    resolve => setTimeout(() => resolve(callback(value)), 1000)
)

const miValor = 2;

ejecutarTarea(task1, miValor)
    .then(respuesta => {
        console.log(`Tarea 1 ejecutada: ${respuesta}`);
        return ejecutarTarea(task2, respuesta);
    })
    .then(respuesta => {
        console.log(`Tarea 2 ejecutada: ${respuesta}`);
        return ejecutarTarea(task3, respuesta);
    })
    .then(respuesta => {
        console.log(`Tarea 3 ejecutada: ${respuesta}`);
    })
    .then(() => {
        console.log("Finalizado!");
    })
    .then(() => {
        console.log("Fin 2");
    })
    .finally( () => {
        console.log("Fin desde finally");
    })

*/




/**
 * Estados de las promesas:
 * pending: aun no se ha resuelto ni ejecutado
 * fullfilled: resuelta exitosamente
 * rejected: falló
 */
// const valorBoleano = true;

// const ejemploPromise = (boleano) => new Promise( (resolve, rejected) => setTimeout(() => boleano ? resolve(boleano): rejected(boleano), 8000));

// const tarea = ejemploPromise(valorBoleano);
// console.log(tarea);

// tarea
//     .then(() => {
//         console.log(tarea)
//     })
//     .catch(() => {
//         console.log(tarea)
//     })
//Función que se pasa como argumento a otra función 
// y que debe ejecutarse despues de que algo ocurra

//funcion que se pasará como argumento
function despedirse(){
    console.log("Adios!!!");
}


//función que utiliza la función como parámetro
function saludar(nombre, callback) {
    console.log("Hola " + nombre);

    //Ejecución del callback
    callback();
}

saludar("bicri", despedirse);


console.log("--------------- Arrow -----------------------")
//con arrow function
const despedirseArrow = nombre => console.log("adios desde arrow!!! - " + nombre);

const saludarArrow = (nombre, callback) => {
    console.log("Hola desde arrow - " + nombre);

    //Ejecución del callback
    callback(nombre);
}

saludarArrow("Isaac", despedirseArrow);



//CALLBACK HELL
console.log("\n\n ---------- Iniciando callback hell ----------------");

setTimeout(() => {
    console.log("Paso 1");
    
    setTimeout(() => {
        console.log("Paso 2");

            setTimeout(() => {
                console.log("Paso 3");

                setTimeout(() => {
                    console.log("Finalizado!");
                }, 1000);

        }, 1000);

    }, 1000);

}, 1000);


/**
 * Cuando hay operaciones que toman mucho tiempo en ejecutarse:
 * consultas al exterior, BD, Llamadas a apis, leer archivos
 * settimeout, setInterval
 * 
 * Se debe usar un callback cuando una función espera el resultado de otra, sin detener
 * la ejecución del programa (asincronia)
 */


// console.log("\n\n\n\n ----- Bonus ---------");

// console.log("Task 1");

// setTimeout( () => console.log("Task 2"), 0);

// console.log("Task 3");


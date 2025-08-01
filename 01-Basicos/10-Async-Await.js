//IIFE: Expresion de funcion ejecutada inmediatamente
(async function() {

    const task1 = value => value + 1; 
    const task2 = value => value * 10; 
    const task3 = value => value - 5;

    const ejecutarTarea = (callback, value) => new Promise( 
        resolve => setTimeout(() => resolve(callback(value)), 1000)
    )

    const miValor = 2;



    const resp1 = await ejecutarTarea(task1, miValor);
    const resp2 = await ejecutarTarea(task2, resp1);
    const resp3 = await ejecutarTarea(task3, resp2);

    console.log(resp1);
    console.log(resp2);
    console.log(resp3);
})()
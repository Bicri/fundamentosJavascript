

const primerDiv = document.querySelector("#miDiv");
console.log(primerDiv);

const todos = document.querySelectorAll("div");
console.log(todos);

const padre = document.querySelector("div.border");
console.log(padre);

const todosMenosElPrimero = document.querySelectorAll(".border :not(:first-child)");
console.log(todosMenosElPrimero);

const impares = document.querySelectorAll(".border :nth-child(odd)");
console.log(impares);

const pares = document.querySelectorAll(".border :nth-child(even)");
console.log(pares);

const formula = document.querySelectorAll(".border :nth-child(n + 2)");
console.log(formula);


const txtType = document.querySelector("[type='text']");
console.log(txtType);

const txtName = document.querySelector("[name='txtInput']");
console.log(txtName);

const txtDataSet = document.querySelector("[data-id='1']");
console.log(txtDataSet);


//Event boubling
const table = document.querySelector("table");
table.addEventListener("click", hacerAlgo);

function hacerAlgo(evt) {
    console.log({evt})
    const elemento = evt.target;
    console.log(elemento)

    if(!elemento.classList.contains("btn") ) return;

    const row = elemento.closest("tr");
    console.log(row);

    const rowHermanoPrev = row.previousElementSibling;
    console.log(rowHermanoPrev);

    const rowHermanoNext = row.nextElementSibling;
    console.log(rowHermanoNext);
}


//Focus: no se propagada --> directo en el elemento
//Focusin: burbujea --> desde un contenedor hacia los inputs

// txtName.addEventListener("focus", () => console.log("Tengo el foco"));
// txtName.addEventListener("blur", () => console.log("Perdí el foco"));
// txtName.addEventListener("change", () => console.log("Cambio el valor"));


// txtName.addEventListener("cut", () => console.log("valor cortado"));
// txtName.addEventListener("copy", () => console.log("valor copiado"));
// txtName.addEventListener("paste", () => console.log("valor pegado"));



// txtName.addEventListener("keydown", () => console.log("Tecleado pero no soltado")); //Al presionar la tecla: Detecta que tecla se presionó
// txtName.addEventListener("keyup", () => console.log("Tecleado y soltado")); //Al soltar la tecla --> confirmar acciones o limpieza
txtName.addEventListener("input", () => console.log("Tecleado y soltado")); //Detecta el cambio del valor (cambio inmediato), a diferencia de change se ejecuta en el blur
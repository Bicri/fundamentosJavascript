
const contenedorInner = document.querySelector("#contenedorInner");
const btnInner = document.querySelector("#btnInner");
const btnCreateElement = document.querySelector("#btnCreateElement");
const contenedorCreate = document.querySelector("#contenedorCreate");
const btnVaciar = document.querySelector("#btnVaciar");

const frutas = ["Limon", "Naranja", "Mandarina", "Pera", "Cereza"]


function onCrearInner() {
    // contenedorInner.innerHTML = `
    // <ul>
    //     ${frutas.map(fruta => `<li>${fruta}</li>`).join("")}
    // </ul>`;

    contenedorInner.innerHTML = `
    <ul>
        ${frutas.reduce((acum, fruta) => acum + `<li class="bg-color">${fruta}</li>`, "")}
    </ul>`;
    
}

const onCreateElement = (frutas) => {
    const ul = document.createElement("ul");
    frutas.forEach(fruta => {
        const li = document.createElement("li");
        li.textContent = fruta;
        li.classList.add("bg-color");
        li.style.paddingTop = "0.5rem";
        ul.appendChild(li)
    });

    contenedorCreate.appendChild(ul);
}

const onClear = () => {
    contenedorInner.innerHTML = "";

    // while (contenedorCreate.hasChildNodes()) {
    //     contenedorCreate.removeChild(contenedorCreate.firstChild)
    // }

    while (contenedorCreate.firstChild) {
        contenedorCreate.removeChild(contenedorCreate.firstChild)
    }
}

btnInner.addEventListener("click", onCrearInner)
btnCreateElement.addEventListener("click", () => onCreateElement(frutas))
btnVaciar?.addEventListener("click", onClear)
const obj = {
    propiedad1: "propiedad1",
    propiedad2: "propiedad2",
    propiedad3: "propiedad3",
}

const array = [1, "2", true, 2,3,4,5,6];

//const {propiedad1:propiedadx} = obj
const {propiedad1, propiedad2, propiedadN} = obj;
console.log({
    propiedad1, propiedad2, propiedadN
})

const [AprimerPosicion, BsegundaPosicion, ,,, CPosicionN] = array;
console.log({
    AprimerPosicion, 
    BsegundaPosicion,
    CPosicionN
})
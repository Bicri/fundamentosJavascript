export const miFuncion = () => {

    const objeto = {
        nombre: "Isaac",
        edad: 26
    }

    const onModifiedObject = (key, value) => {

        if(!objeto.hasOwnProperty(key)) return;

        objeto[key] = value;
    }

    return {
        objeto,
        onModifiedObject
    }
}

export const miFuncion2 = () => {
    let valor1 = 0;

    const sumar1 = () => valor1 += 1;

    const getValue = () => valor1;

    return {
        sumar1,
        getValue
    }
}
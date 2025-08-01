
const tamanio = 10;
const url = `https://picsum.photos/v2/list?limit=${tamanio}`

const btnApi = document.querySelector("#btnApi");

const getData = async() => {
    try {
        const resp = await fetch(url);
        console.log(resp);

        const data = await resp.json();
        console.log(data);
    }catch(err)
    {
        console.log(err)
    }
    console.log("Hola");
}

const getDataThen = async() => {
    fetch(url)
        .then( resolve => {
            console.log(resolve);
            return resolve.json();
        })
        .then(resolve => {
            console.log(resolve)
        })
}


btnApi.addEventListener("click", getData)
// btnApi.addEventListener("click", getDataThen)
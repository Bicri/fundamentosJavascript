
const urlBase = `https://picsum.photos/v2/list`;

const btnApi = document.querySelector("#btnApi");

btnApi.addEventListener("click", promiseAll)


async function promiseAll(){
    const [promesa10, promesa2] = await Promise.all([get10(), get2()]);

    console.log({
        promesa10,
        promesa2
    });
}

async function promiseSettled() {
    const [resp10, resp2] = await Promise.allSettled([get10(), get2()])
    
    resp10.status === "fulfilled"
        ? console.log({valores: resp10.value})
        : console.log({error: resp10.reason})

    resp2.status === "rejected" 
        ? console.log({error: resp2.reason})
        : console.log({valores: resp2.value})
}

const get10 = async() => {
    try {
        const endpoint = `${urlBase}?limit=${10}`;
        const resp = await fetch(endpoint);
        const data = await resp.json();
        return data;
    }catch(err)
    {
        console.log(err)
        throw new Error(err)
    }
}

const get2 = async() => {
    // try {
        const endpoint = `${urlBase}xd?limit=${2}`; //Url erronea para ejemplo de error
        const resp = await fetch(endpoint);
        const data = await resp.json();
        return data;
    // }catch(err)
    // {
    //     console.log(err);
    // }
}
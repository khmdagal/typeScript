function processData(val: unknown) {

    if (
        typeof val === 'object' &&
        !!val &&
        'log' in val &&
        typeof val.log === 'function'
    ) {
        val.log()
    }
}

function doYouKnowTypeYet(data: unknown) {

    return data
    //.toLoawercase()
}
/*
If you use unknown type in TypeScript
it forces you to do more complext type checks
before using the value.

Its a commen when you as developer don't know 
what values that will come




-- You need to narrow before usig it.
        * typeof

        * instanceof

        * custom type guards

        * Array.isArray

You can not use without explicitly checking the type of value by using 
normal JavaScript typeoff key word with the if statement.




Common use case of unknow type is API Responses

async function
*/
console.log(doYouKnowTypeYet('HELLO WORLD'))
console.log(doYouKnowTypeYet(44))

//Common use case of unknow type is API Responses

async function fetchData(): Promise<unknown> {
    const res = await fetch('https://restcountries.com/v3.1/all?fields=name')
    const countries = res.json()
    return countries[0] // this will not work and TypeScript will force to properly check the type value before accessing it.
}

console.log(fetchData())

async function properlyTypeCheckCourtiesData(): Promise<unknown> {
    
    const res = (await fetch('https://restcountries.com/v3.1/all?fields=name'))
   
    if (
        typeof res === 'object' &&
        !!res &&
        'name' in res
    ) {
        const countries = await res.json()

        console.log(countries)
    }

}

properlyTypeCheckCourtiesData()
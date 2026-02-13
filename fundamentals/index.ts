// === Object Types ===

let user: {
    name:string,
    aga:number | string,
    hobbies: string[],
    role: {
        description:string,
        id:number
    }
} = {
    name: "Khadar",
    aga:35,
    hobbies: ['Coding', 'Problem Solving'],
    role:{
        description: 'Developer',
        id: 6
    }
}


// ==== Must Not Be Null ====

let value: {} = 'Some text'
value = null // ❌
value = undefined  // ❌
value = 0 // ✅
value = false // ✅
/*
This {} when is used as a type it is not an empty object
but it means any type value but not NUll and undefine.

 */


console.log(value)
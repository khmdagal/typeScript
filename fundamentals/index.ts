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


console.log(user)


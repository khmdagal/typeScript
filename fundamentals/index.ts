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

// ==== Recod Type ====
/*
The Record type is a utility type in TypeScript that allows you to create an object type 
with specified keys and values. It takes two type parameters: 
* the first one represents the keys of the object, 
* the second one represents the type of the values associated with those keys.

The syntax for using the Record type is as follows:

Record<Keys, Type>

Where:
- Keys: This can be a union of string literals, a string, or a number. It defines the keys of the object.
- Type: This is the type of the values that will be associated with the keys.

==>>For example, 
if you want to create an object type where the keys are strings and the values are numbers, 
you can use Record like this:

type MyRecord = Record<string, number>;

This means that MyRecord is an object type where any string key will have a number value.

You can also specify specific keys using string literals:

type MyRecord = Record<'key1' | 'key2', number>;

In this case, MyRecord is an object type that must have 'key1' and 'key2' as keys, and both must have number values.

The Record type is particularly useful when you want to create a type for an object that has a dynamic set of keys but a consistent value type. It helps to ensure type safety while working with objects that have varying keys.
 */
type MyRecord = Record<string, number | string | string[]>

let data: MyRecord = {
    name: "Khadar",
    profession: "Developer",
    languages: ["JavaScript", "TypeScript", "Python"],
    experience: 3
}

//console.log(data)



// ==== Working with Enums ====
// enum Role {
//     Admin = 'Admin',
//     User =  'User',
//     Guest = 'Guest'
// }   

// let userRole: Role = Role.Admin
//console.log(userRole) ===>> error SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
//  following the tutorial but run into error because of the enum and typecript issues.


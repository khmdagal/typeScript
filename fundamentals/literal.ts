// ==== Litteral Types ====

/*
Instead of using enums in TypeScript, you can use string literal
with union types | to achieve similar funcationality with enums 
but with better type safety and flexibility.
and litteral types are more popular in TypesScript then enums.
 */

// example of using string value as a type
let role: 'student' = 'student' // ✅
// here the role can only be 'student' 
// and if we try to assign any other value 
// it will cause a type error
// because the type of role is 'student' 
// and it can only be assigned the value 'student'
// role = 'teacher' // ❌ This will cause a type error
//===== This does not give us the flexibility we need,=====



//===== Using Union Types with String Literals ====
let role2: 'student' | 'teacher' | 'admin' = 'student' // ✅
console.log(role2 =  'student') // ✅
role2 = 'teacher' // ✅
console.log(role2) // ✅
role2 = 'admin' // ✅
console.log(role2) // ✅
// role2 = 'manager' // ❌ This will cause a type error because 'manager' is not part of the union type

// By combining the knowledge we have learned so far,
// tuple types with union types
let possiblleResultes: [1 | 'success', 0 | 'failure']= [1, 0] // ✅
const studen1Result: possiblleResultes = [1, 'success']
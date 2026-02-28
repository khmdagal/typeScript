function add(a:number,b:number): number{
    return a + b;
}

console.log(add(2,3)); // Output: 5
console.log(add("Hello, ", "world!")); // Output: "Hello, world!"

function multiply(a:number,b:number){
    return a * b;
}
/*
You can use the return type annotation to specify the type of value that 
the function will return.

or you can omit the return type annotation, 
and TypeScript will infer the return type 
based on the function's implementation. 
In this case, since the function returns a number, 
TypeScript will infer the return type as number.
*/
console.log(multiply(2,3)); // Output: 6
console.log(multiply(4,5)); // Output: 20
//== Never Type ==

/*
The never type in TypeScript represents values that never occur.
It is used to indicate that a function will never return a value 
or that a variable will never hold a value.
The never type is often used in situations where a function throws 
an error or has an infinite loop, 

** As these scenarios prevent the function from returning a value**.

Here's an example of a function that uses the never type:

*/

function throwError(message: string): never {
    throw new Error(message);
}

throwError("This is an error!"); 
// This will throw an error and never return a value.

/*
In this example, the throwError function is declared with a 
return type of never, indicating that it will never return a value. 
Instead, it throws an error, which prevents it from returning anything.
The never type is useful for functions that are expected to throw errors 
or have infinite loops,  as it provides a clear indication that the 
function will not produce a value.
*/  
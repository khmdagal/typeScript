// === Void Type ===

/*
The void type in TypeScript represents the absence of returned a value.
It is commonly used as the return type of fucntions tha do not return a value.
When a function is declared with a return type of void, 
it indicates that the function does not return any value.
This means that the function can perform some actions or side effects,
but it does not produce a result that can be used by the caller.

Here's an example of a function that uses the void type:

*/

function logMessage(message: string) {
    console.log(message);
}

logMessage("Hello, world!"); // Output: "Hello, world!"
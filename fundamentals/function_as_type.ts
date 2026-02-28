const logMsg = (msg: string) =>{

return msg;
}
//logMsg("Hello, world!"); // Output: "Hello, world!"

function performJob(cb: (m: string) => void){
  cb("Job completed");
}
performJob(logMsg); // Output: "Job completed"

type User = {
  name: string;
  age: number;
  great : () =>  string;
}

let user: User = {
  name: "Alice",
  age: 30,
  great: () =>  `Hello, I'm ${user.name}!`
}
console.log(user.great()); // Output: "Hello, I'm Alice!"

/*
In this example, we define a function logMsg that takes 
a string message and returns it. 
We then define a function performJob that takes 
a callback function cb as an argument. 

The callback function is expected to take a string argument 
and return void. 
When we call performJob with logMsg as the callback, 
it executes logMsg with the message "Job completed". 
Since logMsg returns the message, it will be passed to performJob,
which will then execute the callback and print "Job completed".
*/
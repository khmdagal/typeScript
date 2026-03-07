function generateError(msg?: string){

}



type User = {
    name: string,
    age: number,
    role?: 'admin' | 'guest'
}


const user : User ={
    name: 'adam',
    age: 20
}
/*
OPTIONAL PARAMETERES
* You can specify optional parameters by adding question mark before setting type balue 
example msg?: string

This means when generateError function is executed to pass a message is optional
and you code will runt crush becuase there is not parameter.


OPTIONAL PROPERTIES

Similarly you can make some object type properties optional.
Now user user object has not role property and there is not error
because we make the role property optional by using question mark.
*/
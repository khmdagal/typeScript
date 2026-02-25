// == Type Aliases and Custom Types ==

/*
Type aliases allow you to create a new name for a type. 
This can be useful for improving code readability and maintainability, 
especially when dealing with complex types or when you want 
to give a more descriptive name to a type.
*/

// Example of using type aliases
type UserID = string | number
type Role = 'SuperAdmin' | 'Admin' | 'User' | 'Guest'

type User = {
    id: UserID,
    name: string,
    email: string,
    role: Role
}

const user1: User = {
    id: 'abc123',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'User'
}



function access(role: Role ){

}
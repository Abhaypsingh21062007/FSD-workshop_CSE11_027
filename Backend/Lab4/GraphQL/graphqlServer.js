import express from 'express';
import {buildSchema} from 'graphql';
import { createHandler } from 'graphql-http';

const app = express();
//const port = 8000;

app.listen(8000 , () =>{
    console.log("Server is running on port 8000");
});

const users = [
    {id: "1" , name:"Aarav", role:"Developer"},
    {id: "2" , name:"Priya", role:"Architect"},
];

// Define the graphql schema
const schema = buildSchema(`
    type User{
        id:ID!
        name: String!
        role: String!
    }

    type Query{
        users: [User]
        user(id: ID!) : User
    }

    type Mutation{
        addUser(name: String! , role: String!): User
    }
`);

// Define Resolvers (Function that return the data)
const rootValue = {
    users: () => users,
    user: ({id}) => users.find((u) => u.id === id),
    addUser: ({name , role}) => {
        const newUser = {id: String(users.length + 1), name, role};
        users.push(newUser);
        return newUser;
    },
};

app.get('/', (req,res) => {
    res.end("Server is running")
})

// Mount the GrapgQl endpoint
app.all("/graphql", createHandler({schema , rootValue}));

app.listen(4000 , () => {
    console.log("GraphQl server running at browser")
})

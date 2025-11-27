const express = require("express")
const { graphqlHTTP } = require("express-graphql")
const {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLInt,
  GraphQLString,
  GraphQLList,
} = require("graphql")

const userData = require("./MOCK_DATA.json")

const app = express()

const UserType = new GraphQLObjectType({
  name: "User",
  fields: () => ({
    id: { type: GraphQLInt },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    email: { type: GraphQLString },
    password: { type: GraphQLString },
  }),
})

// query is related to get method for querying and getting data
const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    getAllUsers: {
      type: new GraphQLList(UserType),
      args: {
        id: { type: GraphQLInt },
      },
      resolve(parent, args) {
        return userData
      },
    },
    // getUserById,
  },
})

// mutation is related to post, patch, or delete method for manipulating data
const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    createUser: {
      type: UserType,
      args: {
        firstName: { type: GraphQLString },
        lastName: { type: GraphQLString },
        email: { type: GraphQLString },
        password: { type: GraphQLString },
      },
      resolve(parent, args) {
        userData.push({
          id: userData.length + 1,
          firstName: args.firstName,
          lastName: args.lastName,
          email: args.email,
          password: args.password,
        })
        return args
      },
    },
    // updateUser,
    // deleteUser
  },
})
const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation,
})

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    graphiql: true,
  })
)

// example to get all users => go to localhost:3000/graphql then write like bellow
// query{
//   getAllUsers{
//     firstName,
//     lastName,
//     email
//   }
// }

// example to create user => write like down here
// mutation{
//   createUser(firstName: "Dimas", lastName: "Mukhtar", email: "myemail@gmail.com", password: "notmyactualpassword"){
//     firstName,
//     lastName,
//     email
//   }
// }
app.listen(3000, () => console.log("server is running"))

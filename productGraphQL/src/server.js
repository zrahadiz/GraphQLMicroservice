// src/server.js
require("dotenv").config();
const { ApolloServer } = require("apollo-server");
const { typeDefs } = require("./schemas/productSchema");
const { resolvers } = require("./resolvers/productResolver");

const PORT = process.env.PORT || 4000;

const server = new ApolloServer({
  typeDefs,
  resolvers,
  playground: true,
});

server.listen({ port: PORT }).then(({ url }) => {
  console.log(`🚀 Product GraphQL running at ${url}`);
});

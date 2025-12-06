const { gql } = require("apollo-server");

const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    category: String!
    price: Int!
  }

  input CreateProductInput {
    name: String!
    category: String!
    price: Int!
  }

  input UpdateProductInput {
    name: String
    category: String
    price: Int
  }

  type Query {
    product(id: ID!): Product
    products(name: String, category: String): [Product!]!
  }

  type Mutation {
    createProduct(data: CreateProductInput!): Product!
    updateProduct(id: ID!, data: UpdateProductInput!): Product!
    deleteProduct(id: ID!): Boolean!
  }
`;

module.exports = { typeDefs };

const { gql } = require('apollo-server-express');

const typeDefs = gql`
  # User type for CRUD operations
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
    createdAt: String!
    updatedAt: String!
  }

  # Query type - for fetching data
  type Query {
    # Get all users with pagination (offset & limit)
    getAllUsers(offset: Int, limit: Int): [User!]!

    # Get user by ID (path parameter)
    getUser(id: ID!): User

    # Get total count of users
    getUserCount: Int!
  }

  # Mutation type - for creating, updating, and deleting data
  type Mutation {
    # Create a new user
    createUser(input: CreateUserInput!): User!

    # Update an existing user
    updateUser(id: ID!, input: UpdateUserInput!): User

    # Delete a user by ID
    deleteUser(id: ID!): Boolean!

    # Bulk delete users by age
    deleteUsersByAge(age: Int!): Int!
  }

  # Input types for mutations
  input CreateUserInput {
    name: String!
    email: String!
    age: Int
  }

  input UpdateUserInput {
    name: String
    email: String
    age: Int
  }
`;

module.exports = typeDefs;

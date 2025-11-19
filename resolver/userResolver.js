const userStore = require('../data/userStore');

const resolvers = {
  Query: {
    // Get all users with pagination (limit & offset)
    getAllUsers: async (parent, args, context) => {
      const limit = parseInt(args.limit) || 10;
      const offset = parseInt(args.offset) || 0;

      return userStore.getAllUsers(limit, offset);
    },

    // Get a specific user by ID (path parameter)
    getUser: async (parent, args, context) => {
      const user = userStore.getUser(args.id);
      if (!user) {
        throw new Error(`User with ID ${args.id} not found`);
      }
      return user;
    },

    // Get total count of users
    getUserCount: async (parent, args, context) => {
      return userStore.getUserCount();
    },
  },

  Mutation: {
    // Create a new user
    createUser: async (parent, args, context) => {
      // Validate input
      if (!args.input.name || !args.input.email) {
        throw new Error('Name and email are required');
      }

      const newUser = userStore.createUser(args.input);
      return newUser;
    },

    // Update an existing user
    updateUser: async (parent, args, context) => {
      const existingUser = userStore.getUser(args.id);
      if (!existingUser) {
        throw new Error(`User with ID ${args.id} not found`);
      }

      const updatedUser = userStore.updateUser(args.id, args.input);
      return updatedUser;
    },

    // Delete a user
    deleteUser: async (parent, args, context) => {
      const userToDelete = userStore.getUser(args.id);
      if (!userToDelete) {
        throw new Error(`User with ID ${args.id} not found`);
      }

      const deleted = userStore.deleteUser(args.id);
      return deleted;
    },

    // Bulk delete users by age
    deleteUsersByAge: async (parent, args, context) => {
      // Get users BEFORE deleting them
      const usersToDelete = userStore.getUsersByAge(args.age);
      console.log('user to delete:', usersToDelete);

      const deletedCount = userStore.deleteUsersByAge(args.age);
      return deletedCount;
    },
  },
};

module.exports = resolvers;

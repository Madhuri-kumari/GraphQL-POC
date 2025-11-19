// In-memory data store using arrays
// Initialize from `constant/users.js` so initial data is shareable
const initialUsers = require('../constant/users');
let users = initialUsers.map((u) => ({ ...u }));

// Get all users with optional pagination
const getAllUsers = (limit = 10, offset = 0) => {
  return users.slice(offset, offset + limit);
};

// Get user by ID
const getUser = (id) => {
  return users.find((user) => user.id === id);
};

// Get users by age
const getUsersByAge = (age) => {
  return users.filter((user) => user.age === age);
};

// Get total user count
const getUserCount = () => {
  return users.length;
};

// Create a new user
const createUser = (userInput) => {
  const { v4: uuidv4 } = require('uuid');
  const newUser = {
    id: uuidv4(),
    ...userInput,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  users.push(newUser);
  return newUser;
};

// Update an existing user
const updateUser = (id, updateInput) => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return null;
  }

  const updatedUser = {
    ...users[userIndex],
    ...updateInput,
    id: users[userIndex].id, // Keep original ID
    createdAt: users[userIndex].createdAt, // Keep original createdAt
    updatedAt: new Date().toISOString(),
  };

  users[userIndex] = updatedUser;
  return updatedUser;
};

// Delete a user by ID
const deleteUser = (id) => {
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return false;
  }
  users.splice(userIndex, 1);
  return true;
};

// Delete users by age
const deleteUsersByAge = (age) => {
  const initialCount = users.length;
  users = users.filter((user) => user.age !== age);
  return initialCount - users.length;
};

module.exports = {
  getAllUsers,
  getUser,
  getUsersByAge,
  getUserCount,
  createUser,
  updateUser,
  deleteUser,
  deleteUsersByAge,
};

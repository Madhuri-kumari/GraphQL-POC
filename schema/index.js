const fs = require('fs');
const path = require('path');

// Read all .gql files in this folder and concatenate them.
const files = fs.readdirSync(__dirname).filter((f) => f.endsWith('.gql'));
const typeDefs = files.map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');

// Export the concatenated SDL string. The server can pass this directly to makeExecutableSchema.
module.exports = typeDefs;

// If you add more .gql files, they'll be loaded and merged automatically.

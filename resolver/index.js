const fs = require('fs');
const path = require('path');

// Simple merge utility for resolver objects (Query, Mutation, etc.)
function mergeResolvers(resolversArray) {
  return resolversArray.reduce((acc, r) => {
    Object.keys(r).forEach((key) => {
      if (!acc[key]) acc[key] = {};
      Object.assign(acc[key], r[key]);
    });
    return acc;
  }, {});
}

const resolverFiles = fs.readdirSync(__dirname).filter((f) => f !== 'index.js' && f.endsWith('.js'));
const resolversList = resolverFiles.map((f) => require(path.join(__dirname, f)));

module.exports = mergeResolvers(resolversList);

// This index allows adding more resolver files in this folder and they'll be merged automatically.

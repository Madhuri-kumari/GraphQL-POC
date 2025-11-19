# GraphQL Node.js POC

A comprehensive proof of concept demonstrating GraphQL integration with Node.js and Express, including CRUD operations, subscriptions, and advanced features.

## Features

✅ **Express.js Server** - RESTful HTTP server with GraphQL endpoint
✅ **Apollo Server** - Production-ready GraphQL server
✅ **GraphQL Queries** - Fetch users with pagination and filtering
✅ **GraphQL Mutations** - Create, update, and delete users
✅ **GraphQL Subscriptions** - Real-time events for user operations
✅ **Query Parameters** - Support for limit, offset, age filtering
✅ **Path Parameters** - Support for user ID in paths
✅ **Custom Headers** - Extract and use x-user-id, authorization, etc.
✅ **Environment Configuration** - .env file for port and settings
✅ **In-Memory Data Store** - Array-based data storage
✅ **Input Validation** - Required field validation
✅ **Error Handling** - Comprehensive error messages
✅ **Logging** - Console logging for all operations

## Project Structure

```
POC-1/
├── server.js                 # Main Express & Apollo Server setup (server-only logic)
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables (ignored by git)
├── .gitignore                # Git ignore file
├── TESTING.md                # Complete testing guide with examples
├── schema/                   # GraphQL SDL files (one or more .gql files)
│   ├── userSchema.gql        # User type definitions (SDL)
│   └── index.js              # Loads and concatenates .gql files
├── resolver/                 # Resolver modules (merged automatically)
│   ├── userResolver.js       # User Query/Mutation resolvers
│   └── index.js              # Merges resolver files into a single export
├── constant/                 # Shared constants / seed data
│   └── users.js              # Initial in-memory users
├── data/
│   └── userStore.js          # In-memory user data store (uses `constant/users.js`)
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone or navigate to the project directory:
```bash
cd POC-1
```

2. Install dependencies:
```bash
npm install
```

3. The `.env` file is already configured with:
```
PORT=4000
NODE_ENV=development
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:4000`

## Accessing GraphQL

- **Apollo Studio (GraphQL Playground)**: http://localhost:4000/graphql
- **Health Check**: http://localhost:4000/health
- **WebSocket for Subscriptions**: ws://localhost:4000/graphql

## Quick Start Examples

### 1. Get All Users
```graphql
query {
  getAllUsers(limit: 10, offset: 0) {
    id
    name
    email
    age
  }
}
```

### 2. Create a User
```graphql
mutation {
  createUser(input: {
    name: "John Doe"
    email: "john@example.com"
    age: 30
  }) {
    id
    name
    email
    createdAt
  }
}
```

### 3. Update a User
```graphql
mutation {
  updateUser(id: "1", input: {
    age: 31
  }) {
    id
    name
    age
    updatedAt
  }
}
```

### 4. Delete a User
```graphql
mutation {
  deleteUser(id: "1")
}
```

### 5. Subscribe to User Creation
```graphql
subscription {
  userCreated {
    action
    user {
      id
      name
      email
    }
    timestamp
  }
}
```

## Advanced Features

### Query Parameters
- `limit`: Number of users to fetch (default: 10)
- `offset`: Pagination offset (default: 0)
- `age`: Filter users by age

### Path Parameters
- User `id`: Used in getUser, updateUser, deleteUser

### Custom Headers
- `x-user-id`: Custom header to identify the user
- `Authorization`: Standard authorization header
- All headers are logged and available in context

### Subscriptions
Three subscription types are available:
1. **userCreated** - Triggered when a new user is created
2. **userUpdated** - Triggered when a user is updated
3. **userDeleted** - Triggered when a user is deleted

## API Reference

### Query Operations

| Operation | Parameters | Description |
|-----------|-----------|-------------|
| `getAllUsers` | limit?, offset? | Get all users with pagination |
| `getUser` | id | Get a single user by ID |
| `getUsersByAge` | age | Get users by age |
| `getUserCount` | - | Get total count of users |

### Mutation Operations

| Operation | Parameters | Description |
|-----------|-----------|-------------|
| `createUser` | input (name, email, age?) | Create a new user |
| `updateUser` | id, input (name?, email?, age?) | Update a user |
| `deleteUser` | id | Delete a user |
| `deleteUsersByAge` | age | Delete all users of a specific age |

### Subscription Operations

| Operation | Returns | Triggered By |
|-----------|---------|--------------|
| `userCreated` | UserEvent | createUser mutation |
| `userUpdated` | UserEvent | updateUser mutation |
| `userDeleted` | UserDeletedEvent | deleteUser or deleteUsersByAge mutation |

## Data Storage

All data is stored in-memory using JavaScript arrays. The data persists only while the server is running. On restart, the server initializes with sample data (3 default users).

### Sample Initial Data
```javascript
[
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    age: 30,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  },
  // ... more users
]
```

## Testing

### Using GraphQL Playground
1. Navigate to http://localhost:4000/graphql
2. Use the built-in editor to write and execute queries
3. Open multiple tabs to test subscriptions alongside mutations

### Using cURL
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -H "x-user-id: user-123" \
  -d '{"query":"{ getAllUsers { id name } }"}'
```

### Using Thunder Client / Postman
1. Create a POST request to http://localhost:4000/graphql
2. Set Content-Type header to application/json
3. Add custom headers (x-user-id, Authorization, etc.)
4. Send GraphQL query in request body

For comprehensive testing examples, see [TESTING.md](./TESTING.md)

## Console Logging

All operations log to console with visual indicators:
- 📖 Query operations
- ✏️ Mutation operations
- 🔔 Subscription operations
- ✅ Success operations
- ❌ Error operations
- 🗑️ Delete operations

Example console output:
```
✏️ Mutation: createUser
  Input: { name: 'Alice', email: 'alice@example.com', age: 27 }
  Created by user ID: user-123
✅ User created: 550e8400-e29b-41d4-a716-446655440000
```

## Environment Variables

Configure via `.env` file:

```env
PORT=4000                    # Server port
NODE_ENV=development         # Environment (development/production)
APOLLO_KEY=optional_key      # Optional Apollo Studio key
```

## Error Handling

The server includes comprehensive error handling:

- **Missing required fields**: Returns validation error
- **User not found**: Returns appropriate 404-style error
- **Invalid operations**: Returns descriptive error messages
- **Server errors**: Logged to console with details

Example error response:
```json
{
  "errors": [
    {
      "message": "User with ID invalid-id not found",
      "extensions": {
        "code": "GRAPHQL_VALIDATION_FAILED"
      }
    }
  ]
}
```

## Browser Compatibility

- Chrome, Firefox, Safari (latest versions)
- Works with GraphQL Playground and Apollo Studio
- WebSocket support required for subscriptions

## Troubleshooting

### Port Already in Use
Change the port in `.env`:
```env
PORT=4001
```

### Node Modules Not Installed
```bash
npm install
```

### WebSocket Connection Failed
Ensure WebSocket upgrade is available. The server handles this automatically through Apollo Server.

### Subscription Not Triggering
1. Ensure subscription is active in one tab
2. Execute mutation in another tab
3. Check browser console for errors

## Future Enhancements

- Database integration (MongoDB, PostgreSQL)
- Authentication/Authorization
- Rate limiting
- Caching strategies
- File upload support
- Batch operations
- Real database persistence
- Unit and integration tests

## License

MIT

## Support

For questions or issues, refer to:
- [TESTING.md](./TESTING.md) - Detailed testing guide
- [GraphQL Official Docs](https://graphql.org/)
- [Apollo Server Docs](https://www.apollographql.com/docs/apollo-server/)
- [Express.js Docs](https://expressjs.com/)

---

**Happy GraphQL coding! 🚀**

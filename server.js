require('dotenv').config();
const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const { makeExecutableSchema } = require('@graphql-tools/schema');
const http = require('http');

// Import schema and resolvers (merged from schema/ and resolver/ folders)
const typeDefs = require('./schema');
const resolvers = require('./resolver');

// Initialize Express app
const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

// Middleware
app.use(express.json());

// Custom middleware to extract query parameters, path parameters, and headers
app.use((req, res, next) => {
  req.customContext = {
    queryParams: req.query,
    pathParams: req.params,
    headers: req.headers,
  };
  next();
});

// Create executable schema
const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});

// Create HTTP server
const httpServer = http.createServer(app);

// Apollo Server setup
let apolloServer = null;

const startApolloServer = async () => {
  apolloServer = new ApolloServer({
    schema,
    context: ({ req, connection }) => {
      // For HTTP requests
      if (req) {
        return {
          queryParams: req.query,
          pathParams: req.params,
          headers: req.headers,
          userId: req.headers['x-user-id'] || null,
        };
      }
      // For WebSocket (subscriptions)
      if (connection) {
        return {
          queryParams: connection.context.queryParams || {},
          headers: connection.context.headers || {},
          userId: connection.context.userId || null,
        };
      }
      return {};
    },
    plugins: [
      {
        serverWillStart() {
          console.log('Apollo Server starting...');
        },
        serverDidStart() {
          console.log('Apollo Server started!');
        },
      },
    ],
  });

  await apolloServer.start();
  apolloServer.applyMiddleware({ app, path: '/graphql' });
};

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', port });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'GraphQL POC Server',
    graphqlEndpoint: `http://localhost:${port}/graphql`,
    documentation: 'Visit the GraphQL endpoint in Apollo Studio',
  });
});

// Start server
const startServer = async () => {
  try {
    await startApolloServer();

    httpServer.listen(port, () => {
      console.log(`✅ Server is running on http://localhost:${port}`);
      console.log(`📊 GraphQL Playground available at http://localhost:${port}/graphql`);
    });

    // Handle server shutdown gracefully
    process.on('SIGINT', async () => {
      console.log('\n⏸️  Shutting down server...');
      if (apolloServer) {
        await apolloServer.stop();
      }
      httpServer.close(() => {
        console.log('✅ Server stopped');
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('❌ Error starting server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = { app, httpServer };

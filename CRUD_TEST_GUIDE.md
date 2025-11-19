# 📝 GraphQL CRUD Operations Test Guide

## 1️⃣ GET ALL USERS (with offset & limit)

```graphql
query {
  getAllUsers(offset: 0, limit: 10) {
    id
    name
    email
    age
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "getAllUsers": [
      {
        "id": "1",
        "name": "John Doe",
        "email": "john@example.com",
        "age": 30
      }
    ]
  }
}
```

---

## 2️⃣ GET USER BY ID (path parameter)

```graphql
query {
  getUser(id: "1") {
    id
    name
    email
    age
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "getUser": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "age": 30
    }
  }
}
```

---

## 3️⃣ GET USER COUNT

```graphql
query {
  getUserCount
}
```

**Expected Response:**
```json
{
  "data": {
    "getUserCount": 3
  }
}
```

---

## 4️⃣ CREATE USER

```graphql
mutation {
  createUser(input: {
    name: "Alice Johnson"
    email: "alice@example.com"
    age: 27
  }) {
    id
    name
    email
    age
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "createUser": {
      "id": "uuid-generated-id",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "age": 27
    }
  }
}
```

---

## 5️⃣ UPDATE USER

```graphql
mutation {
  updateUser(id: "1", input: {
    age: 31
  }) {
    id
    name
    email
    age
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "updateUser": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "age": 31
    }
  }
}
```

---

## 6️⃣ DELETE USER

```graphql
mutation {
  deleteUser(id: "1")
}
```

**Expected Response:**
```json
{
  "data": {
    "deleteUser": true
  }
}
```

---

## 7️⃣ DELETE USERS BY AGE (bulk delete)

```graphql
mutation {
  deleteUsersByAge(age: 30)
}
```

**Expected Response:**
```json
{
  "data": {
    "deleteUsersByAge": 1
  }
}
```

---

## 🚀 How to Test

1. Open Apollo Studio: `http://localhost:4000/graphql`
2. Copy any query/mutation from above
3. Click **Play** button to execute
4. View response in the right panel

### Using Headers (Optional)
Add custom headers in Apollo Studio:
```json
{
  "x-user-id": "user-123",
  "Authorization": "Bearer token"
}
```

These are logged in server console but not required for operations.

---

## ⚙️ Key Features

✅ **CRUD Operations**: Create, Read, Update, Delete users
✅ **Offset & Limit**: Pagination for getAllUsers
✅ **Path Parameters**: Get user by ID
✅ **Headers Support**: x-user-id and Authorization headers logged
✅ **Query Parameters**: Logged in console
✅ **Array-based Storage**: In-memory user array for data persistence (during runtime)
✅ **Validation**: Name and email required for user creation
✅ **Error Handling**: Proper error messages for invalid operations

---

## 💾 Start Server

```bash
npm start
```

Server runs on: `http://localhost:4000`

# Collaborative To-Do List API

## 1. Project Overview

This project is a REST API for managing tasks using Node.js, Express.js, and MongoDB. It allows users to create, view, update, and delete tasks. Task data is stored permanently in MongoDB.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## 3. Installation and Setup

**Step 1: Install dependencies**

```bash
npm install
```

**Step 2: Create a `.env` file**

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
NODE_ENV=development
```

**Step 3: Start the server**

```bash
npm run dev
```

Make sure MongoDB is running before starting the server.

## 4. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | View all tasks |
| GET | `/api/tasks/:id` | View a single task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id` | Partially update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

**Task Filtering:**
- `/api/tasks?completed=true`
- `/api/tasks?completed=false`

## 5. Testing

All API endpoints were tested using Postman. MongoDB Compass was used to verify that task data was successfully stored and updated.

## 6. Conclusion

This project demonstrates REST API development, database connectivity, CRUD operations, and API testing using Node.js, Express.js, and MongoDB.
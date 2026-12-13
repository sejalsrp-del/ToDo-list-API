# Collaborative To-Do List REST API

## 1. Project Overview

The Collaborative To-Do List REST API is a backend application that allows users to manage tasks. It supports creating, viewing, updating, filtering, and deleting tasks.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## 3. Prerequisites

Before running the project, make sure the following are installed:

- Node.js and npm
- MongoDB Community Server
- Visual Studio Code

## 4. Project Installation

Open the terminal inside the Server folder and run:

```bash
npm install
```

This command installs all the required project dependencies.

## 5. Database Setup

1. Open MongoDB Compass.
2. Connect to the local MongoDB server.
3. Create a database named `taskdb`.
4. Create a collection named `tasks`.

The application uses MongoDB to store task information permanently.

## 6. Environment Configuration

Create a `.env` file inside the Server folder and add the following configuration:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
NODE_ENV=development
```

The `MONGO_URI` connects the application to the local MongoDB database.

**Note:** Do not upload the `.env` file to GitHub because it may contain private configuration details.

## 7. Running the Server

To start the application, run:

```bash
npm run dev
```

If the database connection and server start successfully, the terminal displays:

```text
MongoDB Connected Successfully!
Server is running on http://localhost:5001
```

Open the following URL in a browser to check the server:

`http://localhost:5001`

## 8. API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a new task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve a task by ID |
| PUT | /api/tasks/:id | Update a task |
| PATCH | /api/tasks/:id | Partially update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks?completed=true | Retrieve completed tasks |
| GET | /api/tasks?completed=false | Retrieve incomplete tasks |

## 9. API Testing

The API endpoints are tested using Postman. Different HTTP methods are used to verify task creation, retrieval, updating, filtering, and deletion.

## 10. Conclusion

This project demonstrates the implementation of a REST API using Node.js, Express.js, and MongoDB. It provides the basic operations required to manage tasks and stores the data in a persistent database.
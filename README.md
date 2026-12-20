# Collaborative To-Do List Application

## Project Overview
This project is a Collaborative To-Do List Application developed using React, Node.js, Express.js, and MongoDB. It allows users to register, log in, and manage their personal tasks through a web interface.

## Technologies Used
- Frontend: React.js, Axios, CSS
- Backend: Node.js and Express.js
- Database: MongoDB with Mongoose
- Authentication: JSON Web Token (JWT)
- API Testing: Postman

## Main Features
- User registration and login
- JWT-based authentication
- Protected dashboard
- Create new tasks
- View task lists
- Edit and update tasks
- Mark tasks as completed
- Delete tasks
- Store task information in MongoDB

## Project Structure
- `server/` – Backend API, authentication, and database models
- `todo-ui/` – React frontend application

## Backend Setup
1. Open the server folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and configure:
   ```env
   PORT=5001
   MONGO_URI=mongodb://localhost:27017/taskdb
   JWT_SECRET=your_secret_key
   UI_URL=http://localhost:5173/
   ```
4. Start the backend:
   ```bash
   npm run dev
   ```

## Frontend Setup
1. Open another terminal:
   ```bash
   cd todo-ui
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:5001/api
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```

## Running the Application
Make sure MongoDB is running. Start both the backend and frontend servers. Open the frontend URL:

`http://localhost:5173/`

Users can register or log in to access the dashboard and manage their tasks.

## API Testing
The backend API endpoints were tested using Postman. The Postman collection is included in the server folder.

## Author
Sejal Sherpa

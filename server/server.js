require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const authRouter = require('./routes/authRouter');
const authMiddleware = require('./middleware/auth');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const app = express();

app.use(cors({
    origin: process.env.UI_URL.replace(/\/$/, '')
}));

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Collaborative To-Do List API is running...');
});

// Authentication routes
app.use('/api/auth', authRouter);

// Protected task routes
app.use('/api/tasks', authMiddleware, taskRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5001;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log('Database connection failed!');
        console.log(error.message);
        process.exit(1);
    }
};

startServer();

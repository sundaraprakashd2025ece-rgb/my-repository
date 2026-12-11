
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');

const egRouter = require('./routes/egRouter');
const todoRouter = require('./routes/todoRouter');

const app = express();

dotenv.config();

app.use(express.json());

// Routes
app.use('/', egRouter);
app.use('/api/todos', todoRouter);

// Database
connectDB();

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

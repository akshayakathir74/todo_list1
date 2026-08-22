const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Todo = require("./models/Todo");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB connection failed:");
        console.log(error.message);
    });

// Test server
app.get("/", (req, res) => {
    res.send("Todo Backend is Running!");
});

// Get all todos
app.get("/api/todos", async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Add todo
app.post("/api/todos", async (req, res) => {
    try {
        const todo = new Todo({
            title: req.body.title,
            description: req.body.description
        });

        const savedTodo = await todo.save();

        res.status(201).json(savedTodo);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Update todo
app.put("/api/todos/:id", async (req, res) => {
    try {
        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(todo);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Delete todo
app.delete("/api/todos/:id", async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);

        res.json({
            message: "Todo deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
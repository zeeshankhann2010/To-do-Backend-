const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Temporary data
let todos = [
    {
        id: 1,
        title: "Learn Express.js",
        completed: false
    },
    {
        id: 2,
        title: "Build CRUD API",
        completed: false
    }
];

// HOME
app.get("/", (req, res) => {
    res.json({
        message: "My To-Do REST API is running!"
    });
});

// =========================
// GET - Get all todos
// =========================
app.get("/api/todos", (req, res) => {
    res.json(todos);
});

// =========================
// GET - Get single todo
// =========================
app.get("/api/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const todo = todos.find(todo => todo.id === id);

    if (!todo) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    res.json(todo);
});

// =========================
// POST - Create new todo
// =========================
app.post("/api/todos", (req, res) => {
    const { title, completed } = req.body;

    if (!title) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    const newTodo = {
        id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
        title: title,
        completed: completed || false
    };

    todos.push(newTodo);

    res.status(201).json({
        message: "Todo created successfully",
        todo: newTodo
    });
});

// =========================
// PUT - Update todo
// =========================
app.put("/api/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const todo = todos.find(todo => todo.id === id);

    if (!todo) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    const { title, completed } = req.body;

    if (title !== undefined) {
        todo.title = title;
    }

    if (completed !== undefined) {
        todo.completed = completed;
    }

    res.json({
        message: "Todo updated successfully",
        todo: todo
    });
});

// =========================
// DELETE - Delete todo
// =========================
app.delete("/api/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const todoIndex = todos.findIndex(todo => todo.id === id);

    if (todoIndex === -1) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    const deletedTodo = todos.splice(todoIndex, 1);

    res.json({
        message: "Todo deleted successfully",
        todo: deletedTodo[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
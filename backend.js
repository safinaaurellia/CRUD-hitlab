

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let todos = [
    {
        id: 1,
        text: "Belajar Express.js",
        completed: false
    },
    {
        id: 2,
        text: "Membuat REST API",
        completed: false
    },
    {
        id: 3,
        text: "Testing dengan Postman",
        completed: true
    }
];

// GET
app.get('/api/todos', (req, res) => {
    res.json({
        success: true,
        message: "Data to-do berhasil diambil",
        data: todos
    });
});

// POST
app.post('/api/todos', (req, res) => {
    const { text } = req.body;

    if (!text || !text.trim()) {
        return res.status(400).json({
            success: false,
            message: "Text to-do tidak boleh kosong"
        });
    }

    const newTodo = {
        id: todos.length + 1,
        text: text.trim(),
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json({
        success: true,
        message: "To-do berhasil ditambahkan",
        data: newTodo
    });
});

app.listen(PORT, () => {
    console.log(`Server aktif di http://localhost:${PORT}`);
});

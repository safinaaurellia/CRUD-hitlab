
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Data awal To-Do List
let todos = [
    {
        id: 1,
        text: "Belajar Express.js",
        completed: false
    },
    {
        id: 2,
        text: "Mengerjakan tugas HITLAB",
        completed: false
    },
    {
        id: 3,
        text: "Membuat aplikasi To-Do List",
        completed: true
    }
];

// =========================
// GET - Mengambil semua data
// =========================
app.get('/api/todos', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Data to-do berhasil diambil",
        data: todos
    });
});

// =========================
// POST - Menambahkan data
// =========================
app.post('/api/todos', (req, res) => {
    const { text } = req.body;

    if (!text || !text.trim()) {
        return res.status(400).json({
            success: false,
            message: "Text to-do tidak boleh kosong"
        });
    }

    const newTodo = {
        id: todos.length > 0
            ? Math.max(...todos.map(todo => todo.id)) + 1
            : 1,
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


// ========================
// PUT - Mengupdate data
// ========================

app.put('/api/todos/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = todos.findIndex(
        todo => todo.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "To-do tidak ditemukan"
        });
    }

    const { text, completed } = req.body;

    if (text !== undefined) {
        todos[index].text = text;
    }

    if (completed !== undefined) {
        todos[index].completed = completed;
    }

    res.status(200).json({
        success: true,
        message: "To-do berhasil diperbarui",
        data: todos[index]
    });
});

// =========================
// DELETE - Menghapus data
// =========================
app.delete('/api/todos/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = todos.findIndex(
        todo => todo.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "To-do tidak ditemukan"
        });
    }

    const deletedTodo = todos.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "To-do berhasil dihapus",
        data: deletedTodo[0]
    });
});

// =========================
// Menjalankan server
// =========================
app.listen(PORT, () => {
    console.log(`Server aktif di http://localhost:${PORT}`);
});
  
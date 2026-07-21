const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const GREETING = process.env.GREETING || "Welcome to my Express Dashboard!";

// Middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Sample data
let items = [
    { id: 1, name: "Checking Account", balance: 2500 },
    { id: 2, name: "Savings Account", balance: 8000 }
];

// Serve frontend files
app.use(express.static(__dirname));

// Routes
app.get("/api/items", (req, res) => {
    res.json(items);
});

app.post("/api/items", (req, res) => {
    const newItem = {
        id: Date.now(),
        ...req.body
    };

    items.push(newItem);

    res.status(201).json(newItem);
});

app.get("/api/greet", (req, res) => {
    res.json({
        message: GREETING
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
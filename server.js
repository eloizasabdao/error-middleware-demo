const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/success', (req, res) => {
    res.status(200).json({ success: true, message: "Everything is working!" });
});

app.get('/error', (req, res) => {
    throw new Error("This is a manual error for testing!");
});

app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack); // Log for the developer
    
    res.status(500).json({
        success: false,
        message: err.message || "Something went wrong"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
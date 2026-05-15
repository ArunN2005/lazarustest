const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// New API endpoint for the frontend to fetch
app.get('/api/message', (req, res) => {
    res.json({ message: 'Hello from the Node.js backend!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

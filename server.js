const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// New API endpoint for the frontend to fetch users
app.get('/api/users', (req, res) => {
    const users = [
        { id: 1, name: 'Alice Smith', role: 'Designer' },
        { id: 2, name: 'Bob Johnson', role: 'Developer' },
        { id: 3, name: 'Charlie Brown', role: 'Manager' },
        { id: 4, name: 'Diana Prince', role: 'Engineer' }
    ];
    res.json(users);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

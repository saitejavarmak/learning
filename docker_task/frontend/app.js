const express = require('express');

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

const URL = process.env.BACKEND_URL || 'http://localhost:5000';


// Registration page
app.get('/', (req, res) => {
    res.render('index');
});


// Registration submission
app.post('/register', async (req, res) => {

    try {
        console.log("FormData:", req.body);

        const response = await fetch(`${URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();

        res.send(`
            <h1>Registration Successful</h1>
            <p>Thank you for registering, ${data.username}</p>
            <a href="/">Go Back</a>
        `);

    } catch (error) {
        console.log(error);
        res.status(500).send('Internal Server Error');
    }
});


// API route
app.get('/api', async (req, res) => {

    try {
        const response = await fetch(`${URL}/api`);

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: 'Unable to connect to backend'
        });
    }
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
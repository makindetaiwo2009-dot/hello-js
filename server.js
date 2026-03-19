const express = require ('express');
const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
    // logs every request
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next();
});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    console.log(id);
    res.send(id);
});

app.get('/user/search', (req, res) => {
    const id = req.query.id;
    console.log(id);
    res.send(id);
});

app.get('/', (req, res) => {
    res.send ('Hello');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
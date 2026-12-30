const express = require('express');
const app = express();
const port = 3000;

const bookRoutes = require('./routes/bookRoutes.js');

app.use(express.static('public'));
app.use(express.json());

app.use(logger);
app.use(validateBook);
app.use('/books', bookRoutes);

app.get('/', (req, res) => {
  res.send('welcome to the book server!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
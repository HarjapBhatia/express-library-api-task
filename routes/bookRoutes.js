const express = require('express')
const router = express.Router()
const books = require('./data/books.js')

router.get('/', (req, res) => {
  res.json(books)
});

router.get('/', (req, res) => {
    const { author } = req.query;
    if (author) {
      const filteredBooks = books.filter(book => book.author.toLowerCase() === author.toLowerCase());
      res.json(filteredBooks);
    } else {
      res.json(books);
    }
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const book = books.find(book => book.id === parseInt(id));
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
});

module.exports = router
//d.	Write a program to implement the CRUD operations using Express. js
//CRUD operations overview:

//Create — Add new data (POST)

//Read — Get data (GET)

//Update — Modify existing data (PUT)

//Delete — Remove data (DELETE)

const express = require('express');
const app = express();
const port = 3005;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory "database"
let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
];

// --- READ: Get all books ---
app.get('/books', (req, res) => {
  res.json(books);
});

// --- READ: Get a single book by ID ---
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
  if (book) {
    res.json(book);
  } else {
    res.status(404).send({ message: "Book not found" });
  }
});

// --- CREATE: Add a new book ---
app.post('/books', (req, res) => {
  const newBook = {
    id: books.length + 1, // simple id assignment
    title: req.body.title,
    author: req.body.author
  };

  if(!newBook.title || !newBook.author){
    return res.status(400).send({message: "Title and author are required"});
  }

  books.push(newBook);
  res.status(201).json(newBook);
});

// --- UPDATE: Update a book by ID ---
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex !== -1) {
    const updatedBook = {
      id: bookId,
      title: req.body.title || books[bookIndex].title,
      author: req.body.author || books[bookIndex].author
    };
    books[bookIndex] = updatedBook;
    res.json(updatedBook);
  } else {
    res.status(404).send({ message: "Book not found" });
  }
});

// --- DELETE: Remove a book by ID ---
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex !== -1) {
    books.splice(bookIndex, 1);
    res.send({ message: "Book deleted successfully" });
  } else {
    res.status(404).send({ message: "Book not found" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();

app.use(cors());
app.use(express.json());

// Explicitly serve index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../main/index.html'));
});

// Serve static files
app.use('/', express.static(path.join(__dirname, '../main')));
app.use('/admin', express.static(path.join(__dirname, '../admin')));


// MongoDB connection
mongoose.connect('mongodb://localhost:27017/mangaDB').then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../admin/uploads/'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Import Manga model
const Manga = require('./models/Manga');

const catalogPath = path.join(__dirname, 'data', 'catalog.json');
const usersPath = path.join(__dirname, 'data', 'users.json');
const commentsPath = path.join(__dirname, 'data', 'comments.json');

let catalog = JSON.parse(fs.readFileSync(catalogPath));
let users = JSON.parse(fs.readFileSync(usersPath));
let comments = JSON.parse(fs.readFileSync(commentsPath));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

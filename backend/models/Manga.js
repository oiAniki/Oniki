const mongoose = require('mongoose');

const mangaSchema = new mongoose.Schema({
  title: String,
  category: String,
  rating: Number,
  views: Number,
  status: String,
  createdDate: String
});

const Manga = mongoose.model('Manga', mangaSchema);

module.exports = Manga;

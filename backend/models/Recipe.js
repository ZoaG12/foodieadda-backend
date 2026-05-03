const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  category: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  ingredients: {
    en: [String],
    hi: [String],
    gu: [String]
  },
  instructions: {
    en: [String],
    hi: [String],
    gu: [String]
  }
});

module.exports = mongoose.model('Recipe', recipeSchema);

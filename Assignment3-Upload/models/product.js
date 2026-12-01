var mongoose = require('mongoose');

// Define vehicle information
var productSchema = new mongoose.Schema({
  name: String,
  brand: String,
  price: Number,
  horsepower: Number
});

module.exports = mongoose.model('Product', productSchema);
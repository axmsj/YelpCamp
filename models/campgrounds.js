const mongoose = require('mongoose');
const { Schema } = mongoose;

// schema model for campground
const campgroundSchema = new Schema({
  title: String,
  image: String,
  price: Number,
  description: String,
  location: String,
});

module.exports = mongoose.model('Campground', campgroundSchema);

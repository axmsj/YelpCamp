const mongoose = require('mongoose');
const { Schema } = mongoose;

// schema model for campground
const campgroundSchema = new Schema({
  title: String,
  price: String,
  description: String,
  location: String,
});

module.exports = mongoose.model('Campground', campgroundSchema);

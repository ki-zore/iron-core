const mongoose = require('mongoose');

const gymClassSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  trainer: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], required: true },
  capacity: { type: Number, required: true },
  enrolled: { type: Number, default: 0 },
  imageUrl: { type: String }
});

const membershipSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  durationInMonths: { type: Number, required: true },
  features: [String],
  stripePriceId: { type: String }
});

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  gymClass: { type: mongoose.Schema.Types.ObjectId, ref: 'GymClass', required: true },
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' }
});

module.exports = {
  GymClass: mongoose.model('GymClass', gymClassSchema),
  Membership: mongoose.model('Membership', membershipSchema),
  Booking: mongoose.model('Booking', bookingSchema)
};

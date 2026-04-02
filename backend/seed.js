const mongoose = require('mongoose');
const { GymClass, Membership } = require('./models/CoreModels');
require('dotenv').config();

const classes = [
  { title: 'HYPERTROPHY TRAINING', description: 'Advanced muscle isolation for elite physical transformation.', trainer: 'ELENA VANCE', startTime: '08:00 AM', endTime: '10:00 AM', day: 'Monday', capacity: 15 },
  { title: 'TACTICAL CONDITIONING', description: 'High-intensity metabolic conditioning protocols.', trainer: 'DANTE KING', startTime: '04:00 PM', endTime: '06:00 PM', day: 'Tuesday', capacity: 20 },
  { title: 'ELITE STRENGTH', description: 'Pure powerlifting and biometric strength mastery.', trainer: 'MARCUS THORNE', startTime: '06:00 AM', endTime: '08:00 AM', day: 'Wednesday', capacity: 10 }
];

const memberships = [
  { name: 'Essential', price: 49, durationInMonths: 1, features: ['Full Equipment Access', 'Standard Classes', 'Expert Support'] },
  { name: 'ELITE PRO', price: 99, durationInMonths: 1, features: ['Everything in Essential', 'Premium Classes', 'Weekly Trainer Session', 'Recovery Suite Access'] },
  { name: 'CHAMPION', price: 199, durationInMonths: 1, features: ['Elite Pro Benefits', 'Private Sessions', 'Nutrition Plans', 'VIP Amenities'] }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB for seeding...');
    await GymClass.deleteMany({});
    await Membership.deleteMany({});
    
    await GymClass.insertMany(classes);
    await Membership.insertMany(memberships);
    
    console.log('Seeding successful!');
    process.exit();
  })
  .catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
  });

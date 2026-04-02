const express = require('express');
const router = express.Router();
const { Booking, GymClass } = require('../models/CoreModels');
const jwt = require('jsonwebtoken');

// Simple middleware to protect routes
const protect = (req, res, next) => {
    let token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Not authorized' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

router.post('/', protect, async (req, res, next) => {
    try {
        const { gymClassId } = req.body;
        const gymClass = await GymClass.findById(gymClassId);
        if (!gymClass || gymClass.enrolled >= gymClass.capacity) {
            return res.status(400).json({ message: 'Class is full or not found' });
        }
        
        const booking = await Booking.create({ user: req.user.id, gymClass: gymClassId });
        gymClass.enrolled += 1;
        await gymClass.save();

        res.status(201).json({ status: 'success', data: booking });
    } catch (err) {
        next(err);
    }
});

router.get('/my-bookings', protect, async (req, res, next) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('gymClass');
        res.status(200).json({ status: 'success', data: bookings });
    } catch (err) {
        next(err);
    }
});

module.exports = router;

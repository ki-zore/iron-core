const express = require('express');
const router = express.Router();
const { GymClass } = require('../models/CoreModels');

router.get('/', async (req, res, next) => {
  try {
    const classes = await GymClass.find();
    res.status(200).json({ status: 'success', data: classes });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const newClass = await GymClass.create(req.body);
    res.status(201).json({ status: 'success', data: newClass });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

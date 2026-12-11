const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// GET all incidents
router.get('/', async (req, res, next) => {
  try {
    const incidents = await Incident.find();
    res.json(incidents);
  } catch (err) {
    next(err);
  }
});

// POST new incident
router.post('/', async (req, res, next) => {
  try {
    const incident = new Incident(req.body);
    const saved = await incident.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

// PUT update incident by id
router.put('/:id', async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!incident) {
      const err = new Error('Incident not found');
      err.statusCode = 404;
      return next(err);
    }
    res.json(incident);
  } catch (err) {
    next(err);
  }
});

// DELETE incident by id
router.delete('/:id', async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) {
      const err = new Error('Incident not found');
      err.statusCode = 404;
      return next(err);
    }
    res.json({ message: 'Incident deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
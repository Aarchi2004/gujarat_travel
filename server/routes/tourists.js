const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Model = require('../models/Tourist');

// Create
router.post('/', auth, async (req, res) => {
  try {
    const doc = new Model(req.body);
    await doc.save();
    res.json(doc);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// Read all
router.get('/', auth, async (req, res) => {
  const docs = await Model.find();
  res.json(docs);
});

// Read one
router.get('/:id', auth, async (req, res) => {
  const doc = await Model.findOne({ touristId: req.params.id });
  if (!doc) return res.status(404).json({ msg: 'Not found' });
  res.json(doc);
});

// Update
router.put('/:id', auth, async (req, res) => {
  const updated = await Model.findOneAndUpdate({ touristId: req.params.id }, req.body, { new: true });
  res.json(updated);
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  await Model.findOneAndDelete({ touristId: req.params.id });
  res.json({ msg: 'Deleted' });
});

module.exports = router;

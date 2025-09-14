import express from "express";
import Destination from "../models/Destination.js";

const router = express.Router();

/**
 * CREATE destination
 */
router.post("/", async (req, res) => {
  try {
    const { destination_id, email, destination_name, destination_location, destination_type } = req.body;

    const dest = new Destination({
      destination_id,
      email,
      destination_name,
      destination_location,
      destination_type,
    });

    await dest.save();
    res.status(201).json(dest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * READ all destinations
 */
router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * READ single destination by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const dest = await Destination.findById(req.params.id);
    if (!dest) return res.status(404).json({ error: "Destination not found" });
    res.json(dest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * UPDATE destination
 */
router.put("/:id", async (req, res) => {
  try {
    const updates = req.body;
    const dest = await Destination.findByIdAndUpdate(req.params.id, updates, { new: true });

    if (!dest) return res.status(404).json({ error: "Destination not found" });
    res.json(dest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * DELETE destination
 */
router.delete("/:id", async (req, res) => {
  try {
    const dest = await Destination.findByIdAndDelete(req.params.id);
    if (!dest) return res.status(404).json({ error: "Destination not found" });
    res.json({ message: "Destination deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

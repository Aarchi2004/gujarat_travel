import express from "express";
import multer from "multer";
import Package from "../models/Package.js";

const router = express.Router();

// ⚡ Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "server/uploads/"); // images will be saved here
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ Create a new package (with image upload)
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, description, price } = req.body;

    const newPackage = new Package({
      name,
      description,
      price,
      image: req.file ? req.file.filename : null,
    });

    await newPackage.save();
    res.status(201).json(newPackage);
  } catch (err) {
    res.status(500).json({ message: "Error creating package", error: err });
  }
});

// ✅ Get all packages
router.get("/", async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (err) {
    res.status(500).json({ message: "Error fetching packages", error: err });
  }
});

// ✅ Get one package
router.get("/:id", async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: "Error fetching package", error: err });
  }
});

// ✅ Update package (with optional image)
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, description, price } = req.body;
    const updateData = { name, description, price };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updated = await Package.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: "Package not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating package", error: err });
  }
});

// ✅ Delete package
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Package.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Package not found" });
    res.json({ message: "Package deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting package", error: err });
  }
});

export default router;

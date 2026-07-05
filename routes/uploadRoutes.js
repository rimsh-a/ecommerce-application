import express from "express";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();


router.post("/", upload.array("images", 5), (req, res) => {
  try {
    const files = req.files;

    const fileNames = files.map(file => file.filename);

    res.json({
      message: "Files uploaded successfully",
      files: fileNames
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
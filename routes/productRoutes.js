import express from "express";
import { getProducts, createProduct } from "../controllers/productController.js";
import auth from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getProducts);
 router.post("/",  createProduct);
 router.post("/upload", upload.array("images", 5), (req, res) => {
  console.log("FILES:", req.files); // 👈 add this

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ msg: "No files received" });
  }

  res.json({
    message: "Uploaded successfully",
    files: req.files.map(f => f.filename)
  });
});

export default router;
import express from "express";
import { EMAIL } from "../constants/config.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL,
  });
});

export default router;

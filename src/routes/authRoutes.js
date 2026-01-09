import express from "express";
import { register, login } from "../controllers/authController.js";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/admin", authenticate, authorize("ADMIN"), (req, res) =>
  res.json({ message: "Admin access granted" })
);

export default router;

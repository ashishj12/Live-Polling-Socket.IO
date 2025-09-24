import express from "express";
import {
  registerTeacher,
  loginTeacher,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/teacher-register", registerTeacher);
router.post("/teacher-login", loginTeacher);

export default router;

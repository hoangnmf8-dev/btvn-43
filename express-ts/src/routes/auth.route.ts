import express from "express";
import { authController } from "../controllers/auth.controller";
import { validate } from "../middlewares/validate.middleware";
import { createUserSchema, loginSchema } from "../schemas/auth.schema";
const router = express.Router();

router.post(
  "/auth/register",
  validate(createUserSchema),
  authController.register,
);

router.post("/auth/login", validate(loginSchema), authController.login);

export default router;

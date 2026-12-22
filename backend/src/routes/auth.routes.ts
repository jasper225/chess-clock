import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.ts";
import * as a from "../controllers/auth.controller.ts";

const router = Router();

router.post("/register", a.register);
router.post("/login", a.login);
router.post("/logout", a.logout);
router.get("/me", requireAuth, a.me);

export default router;
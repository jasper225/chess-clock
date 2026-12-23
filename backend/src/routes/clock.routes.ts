import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.ts";
import * as c from "../controllers/clock.controller.ts";

const router = Router();

router.post("/", requireAuth, c.setClock);
router.post("/", requireAuth, c.setTimers);

export default router;
import { Router } from "express";
import * as t from "../controllers/tournament.controller.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/:id", t.getTournament);
router.get("/", t.listTournaments);
router.post("/", requireAuth, t.createTournament);
router.post("/:id", requireAuth, t.joinTournament);
router.get("/:id", t.getTournamentGame);
router.get("/", t.listTournamentGames);
router.post("/", requireAuth, t.createGame);


export default router;
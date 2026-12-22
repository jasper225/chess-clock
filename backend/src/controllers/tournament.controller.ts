import type { Request, Response } from "express";
import { db } from "../prisma/db.ts";
import { z } from "zod";

const tournamentSchema = z.object({
  title: z.string().trim(),
  judgeId: z.number(),
});

const participantSchema = z.object({
  tournamentId: z.number(),
});

const gameSchema = z.object({
  tournamentId: z.number(),
  player1Id: z.number(),
  player2Id: z.number(),
  date: z.date(),
});

export async function getTournament(req: Request, res: Response) {
  try {
    const tournament = await db.orm.public.Tournament.where({
      id: Number(req.params.id),
    })
      .include("participants")
      .first();

    if (!tournament)
      return res.status(404).json({ error: "Tournament not found" });

    res.json(tournament);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function listTournaments(_req: Request, res: Response) {
  try {
    const tournaments = await db.orm.public.Tournament.all();
    if (!tournaments)
      return res.status(404).json({ error: "No tournaments found" });

    res.json(tournaments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function createTournament(req: Request, res: Response) {
  const parsed = tournamentSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: z.flattenError(parsed.error).fieldErrors });
  }
  const { title, judgeId } = parsed.data;
  try {
    const tournament = await db.orm.public.Tournament.create({
      title,
      judgeId,
      organizerId: Number(req.userId),
    });
    res.status(201).json(tournament);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function joinTournament(req: Request, res: Response) {
  const parsed = participantSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: z.flattenError(parsed.error).fieldErrors });
  }
  const { tournamentId } = parsed.data;
  try {
    const participant = await db.orm.public.TournamentParticipant.create({
      tournamentId,
      userId: Number(req.userId),
    });
    res.status(201).json(participant);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function getTournamentGame(req: Request, res: Response) {
  try {
    const game = await db.orm.public.TournamentGame.where({
      id: Number(req.params.id),
    }).first();

    if (!game) return res.status(404).json({ error: "Tournament not found" });

    res.json(game);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function listTournamentGames(_req: Request, res: Response) {
  try {
    const games = await db.orm.public.TournamentGame.all();

    if (!games) return res.status(404).json({ error: "No games found" });

    res.json(games);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function createGame(req: Request, res: Response) {
  const parsed = gameSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: z.flattenError(parsed.error).fieldErrors });
  }
  const { tournamentId, player1Id, player2Id, date } = parsed.data;
  try {
    const game = await db.orm.public.TournamentGame.create({
      tournamentId,
      player1Id,
      player2Id,
      date,
    });
    res.status(201).json(game);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

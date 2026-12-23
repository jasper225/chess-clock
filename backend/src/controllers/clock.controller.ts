import type { Request, Response } from "express";
import { db } from "../prisma/db.ts";
import { z } from "zod";

const clockSchema = z.object({
    tournamentId: z.number(),
    initialTime: z.number(),
    increment: z.int(),
});

const timerSchema = z.object({
    gameId: z.int(),
    player1Time: z.int(),
    player2Time: z.int(),
});

export async function setClock(req: Request, res: Response) {
    const parsed = clockSchema.safeParse(req.body);
    if (!parsed.success) {
    return res
      .status(400)
      .json({ error: z.flattenError(parsed.error).fieldErrors });
  }
  const { tournamentId, initialTime, increment } = parsed.data;
  try {
    const clock = await db.orm.public.ClockSettings.create({
        tournamentId,
        initialTime,
        increment,
    });
    res.status(201).json(clock);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function setTimers(req: Request, res: Response) {
    const parsed = timerSchema.safeParse(req.body);
    if (!parsed.success) {
    return res
      .status(400)
      .json({ error: z.flattenError(parsed.error).fieldErrors });
  }
  const { gameId, player1Time, player2Time } = parsed.data;
  try {
    const timers = await db.orm.public.GameTime.create({
        gameId, 
        player1Time, 
        player2Time
    });
    res.status(201).json(timers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}
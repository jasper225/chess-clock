import type { Request, Response } from 'express';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from '../prisma/db.ts';

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
} as const;

export async function register(req: Request, res: Response) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Email and password required" });
  }

  const existing = await db.orm.public.User.where({ email }).first();
  if (existing) return res.status(400).json({ error: "Account already exists" });

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await db.orm.public.User.create({ email, passwordHash });
  res.status(201).json({ id: user.id, email: user.email });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body ?? {}

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Email and password required" });
  }

  const user = await db.orm.public.User.where({ email }).first();

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid email or password"})
  }

  const token = jwt.sign({ sub: String(user.id), role: user.role }, process.env.JWT_SECRET!, { expiresIn: "7d" });
  res.cookie("token", token, cookieOptions);
  res.json({ id: user.id, email: user.email, role: user.role });
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie("token", cookieOptions);
  res.status(204).end();
}

export async function me(req: Request, res: Response) {
  const user = await db.orm.public.User
    .where({ id: Number(req.userId) })
    .select("id", "email", "name", "username", "role")
    .first();
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
}

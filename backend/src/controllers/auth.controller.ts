import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { db } from "../prisma/db.ts";

const registerSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  firstName: z
    .string()
    .trim()
    .min(2)
    .max(20)
    .regex(/^[a-zA-Z]+$/),
  lastName: z
    .string()
    .trim()
    .min(2)
    .max(20)
    .regex(/^[a-zA-Z]+$/),
  password: z.string().min(8).max(72),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase(),
  password: z.string().min(1).max(72),
});

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
} as const;

export async function register(req: Request, res: Response) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: z.flattenError(parsed.error).fieldErrors });
  }
  const { email, firstName, lastName, password } = parsed.data;

  try {
    const existing = await db.orm.public.User.where({ email }).first();
    if (existing)
      return res.status(400).json({ error: "Account already exists" });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await db.orm.public.User.create({
      email,
      firstName,
      lastName,
      passwordHash,
    });
    res.status(201).json({ id: user.id, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: z.flattenError(parsed.error).fieldErrors });
  }
  const { email, password } = parsed.data;

  try {
    const user = await db.orm.public.User.where({ email }).first();

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign(
      { sub: String(user.id), role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" },
    );
    res.cookie("token", token, cookieOptions);
    res.json({ id: user.id, email: user.email, role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function logout(_req: Request, res: Response) {
  try {
    res.clearCookie("token", cookieOptions);
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function me(req: Request, res: Response) {
  try {
    const user = await db.orm.public.User.where({ id: Number(req.userId) })
      .select("id", "email", "firstName", "lastName", "role")
      .first();
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

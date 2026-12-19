import type { FieldOutputTypes, FieldInputTypes } from './prisma/schema.d.js';

export type User = FieldOutputTypes['public']['User'];
export type Tournament = FieldOutputTypes['public']['Tournament'];
export type TournamentParticipant = FieldOutputTypes['public']['TournamentParticipant'];
export type Role = User['role'];

export type UserInput = FieldInputTypes['public']['User'];
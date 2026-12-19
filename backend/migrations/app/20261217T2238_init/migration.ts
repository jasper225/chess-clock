#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/77026e35010be143da506c521f593c69eb65e226f3487ee10702cd833a90ede6/contract';
import endContract from '../../snapshots/77026e35010be143da506c521f593c69eb65e226f3487ee10702cd833a90ede6/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Tournament',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('judgeId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('organizerId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'TournamentParticipant',
        columns: [
          col('tournamentId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['tournamentId', 'userId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('PARTICIPANT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('username', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'User_role_check_68a410e8',
            sql`"role" IN ('JUDGE', 'ORGANIZER', 'PARTICIPANT')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Tournament',
        constraint: 'Tournament_title_key',
        columns: ['title'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Tournament',
        index: 'Tournament_judgeId_idx_f8fb6fd9',
        columns: ['judgeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Tournament',
        index: 'Tournament_organizerId_idx_17a44ca9',
        columns: ['organizerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TournamentParticipant',
        index: 'TournamentParticipant_tournamentId_idx_d0bd97a6',
        columns: ['tournamentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TournamentParticipant',
        index: 'TournamentParticipant_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Tournament',
        foreignKey: {
          name: 'Tournament_organizerId_fkey',
          columns: ['organizerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Tournament',
        foreignKey: {
          name: 'Tournament_judgeId_fkey',
          columns: ['judgeId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TournamentParticipant',
        foreignKey: {
          name: 'TournamentParticipant_tournamentId_fkey',
          columns: ['tournamentId'],
          references: { schema: 'public', table: 'Tournament', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TournamentParticipant',
        foreignKey: {
          name: 'TournamentParticipant_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

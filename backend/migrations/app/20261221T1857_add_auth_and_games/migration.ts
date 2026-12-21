#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/304d5a6332f6fc67d4cd154e618cbae7a7d7cbe0cd4104cd8cdbc48f35498b66/contract';
import endContract from '../../snapshots/304d5a6332f6fc67d4cd154e618cbae7a7d7cbe0cd4104cd8cdbc48f35498b66/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/77026e35010be143da506c521f593c69eb65e226f3487ee10702cd833a90ede6/contract';
import startContract from '../../snapshots/77026e35010be143da506c521f593c69eb65e226f3487ee10702cd833a90ede6/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'ClockSettings',
        columns: [
          col('increment', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('initialTime', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('tournamentId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['tournamentId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'GameTime',
        columns: [
          col('gameId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('player1TimeLeft', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('player2TimeLeft', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['gameId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'TournamentGame',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('player1Id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('player2Id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('tournamentId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'passwordHash',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'TournamentGame',
        index: 'TournamentGame_tournamentId_idx_d0bd97a6',
        columns: ['tournamentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TournamentGame',
        index: 'TournamentGame_tournamentId_player1Id_idx_f42efec2',
        columns: ['tournamentId', 'player1Id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TournamentGame',
        index: 'TournamentGame_tournamentId_player2Id_idx_686fb976',
        columns: ['tournamentId', 'player2Id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ClockSettings',
        foreignKey: {
          name: 'ClockSettings_tournamentId_fkey',
          columns: ['tournamentId'],
          references: { schema: 'public', table: 'Tournament', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'GameTime',
        foreignKey: {
          name: 'GameTime_gameId_fkey',
          columns: ['gameId'],
          references: { schema: 'public', table: 'TournamentGame', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TournamentGame',
        foreignKey: {
          name: 'TournamentGame_tournamentId_fkey',
          columns: ['tournamentId'],
          references: { schema: 'public', table: 'Tournament', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TournamentGame',
        foreignKey: {
          name: 'TournamentGame_tournamentId_player1Id_fkey',
          columns: ['tournamentId', 'player1Id'],
          references: {
            schema: 'public',
            table: 'TournamentParticipant',
            columns: ['tournamentId', 'userId'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TournamentGame',
        foreignKey: {
          name: 'TournamentGame_tournamentId_player2Id_fkey',
          columns: ['tournamentId', 'player2Id'],
          references: {
            schema: 'public',
            table: 'TournamentParticipant',
            columns: ['tournamentId', 'userId'],
          },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/0efd7d2f0042760c2988bacf79a3f94b3675b1a9ca4512f6681c5a9cb38f8324/contract';
import endContract from '../../snapshots/0efd7d2f0042760c2988bacf79a3f94b3675b1a9ca4512f6681c5a9cb38f8324/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/304d5a6332f6fc67d4cd154e618cbae7a7d7cbe0cd4104cd8cdbc48f35498b66/contract';
import startContract from '../../snapshots/304d5a6332f6fc67d4cd154e618cbae7a7d7cbe0cd4104cd8cdbc48f35498b66/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'GameTime',
        column: 'player1TimeLeft',
        to: 'player1Time',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'GameTime',
        column: 'player2TimeLeft',
        to: 'player2Time',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'TournamentGame',
        column: 'date',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

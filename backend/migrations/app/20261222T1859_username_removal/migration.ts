#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0efd7d2f0042760c2988bacf79a3f94b3675b1a9ca4512f6681c5a9cb38f8324/contract';
import startContract from '../../snapshots/0efd7d2f0042760c2988bacf79a3f94b3675b1a9ca4512f6681c5a9cb38f8324/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/68ec2985be77de8a2ae833ff3ad60143faef0ec54aa574bb29ebe98144130896/contract';
import endContract from '../../snapshots/68ec2985be77de8a2ae833ff3ad60143faef0ec54aa574bb29ebe98144130896/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'User', column: 'name' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'username' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'firstName',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'lastName',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

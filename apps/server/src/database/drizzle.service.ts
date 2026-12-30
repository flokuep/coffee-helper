import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import { CONNECTION_POOL } from './database.module-definition';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { databaseSchema } from './database-schema';

@Injectable()
export class DrizzleService implements OnModuleDestroy {
  public db: NodePgDatabase<typeof databaseSchema>;
  constructor(@Inject(CONNECTION_POOL) private readonly pool: Pool) {
    this.db = drizzle(this.pool, {
      casing: 'snake_case',
      schema: databaseSchema,
    });
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}

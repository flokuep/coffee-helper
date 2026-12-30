import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExtractionDto } from './dto/create-extraction.dto';
import { UpdateExtractionDto } from './dto/update-extraction.dto';
import { databaseSchema } from '../database/database-schema';
import { DrizzleService } from '../database/drizzle.service';
import { and, desc, eq } from 'drizzle-orm';
import { Extraction } from './entities/extraction.entity';

@Injectable()
export class ExtractionService {
  constructor(private readonly drizzleService: DrizzleService) {}

  private async ensureBeanBelongsToGroup(groupId: number, beanId: number) {
    const bean = await this.drizzleService.db.query.beans.findFirst({
      where: and(
        eq(databaseSchema.beans.id, beanId),
        eq(databaseSchema.beans.groupId, groupId),
      ),
    });

    if (!bean) {
      throw new NotFoundException();
    }

    return bean;
  }

  private async findOwnedExtraction(groupId: number, id: number) {
    const [row] = await this.drizzleService.db
      .select({ extraction: databaseSchema.extractions })
      .from(databaseSchema.extractions)
      .innerJoin(
        databaseSchema.beans,
        eq(databaseSchema.extractions.beanId, databaseSchema.beans.id),
      )
      .where(
        and(
          eq(databaseSchema.extractions.id, id),
          eq(databaseSchema.beans.groupId, groupId),
        ),
      )
      .limit(1);

    if (!row) {
      throw new NotFoundException();
    }

    return row.extraction;
  }

  async create(
    groupId: number,
    beanId: number,
    createExtractionDto: CreateExtractionDto,
  ): Promise<Extraction> {
    await this.ensureBeanBelongsToGroup(groupId, beanId);

    const [createdExtraction] = await this.drizzleService.db
      .insert(databaseSchema.extractions)
      .values({ beanId, ...createExtractionDto })
      .returning();

    return createdExtraction;
  }

  async findAllForBean(groupId: number, beanId: number): Promise<Extraction[]> {
    await this.ensureBeanBelongsToGroup(groupId, beanId);

    return this.drizzleService.db.query.extractions.findMany({
      where: eq(databaseSchema.extractions.beanId, beanId),
      orderBy: [desc(databaseSchema.extractions.createdAt)],
    });
  }

  async findOne(groupId: number, id: number): Promise<Extraction> {
    return this.findOwnedExtraction(groupId, id);
  }

  async update(
    groupId: number,
    id: number,
    updateExtractionDto: UpdateExtractionDto,
  ): Promise<Extraction> {
    await this.findOwnedExtraction(groupId, id);

    const [updatedExtraction] = await this.drizzleService.db
      .update(databaseSchema.extractions)
      .set(updateExtractionDto)
      .where(eq(databaseSchema.extractions.id, id))
      .returning();

    if (!updatedExtraction) {
      throw new NotFoundException();
    }

    return updatedExtraction;
  }

  async remove(groupId: number, id: number) {
    await this.findOwnedExtraction(groupId, id);

    const [deletedExtraction] = await this.drizzleService.db
      .delete(databaseSchema.extractions)
      .where(eq(databaseSchema.extractions.id, id))
      .returning();

    if (!deletedExtraction) {
      throw new NotFoundException();
    }
  }
}

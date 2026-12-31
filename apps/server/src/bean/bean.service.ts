import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBeanDto } from './dto/create-bean.dto';
import { UpdateBeanDto } from './dto/update-bean.dto';
import { DrizzleService } from '../database/drizzle.service';
import { databaseSchema } from '../database/database-schema';
import { and, eq } from 'drizzle-orm';
import { Bean } from './entities/bean.entity';
import { UpdateBeanResponseDto } from './dto/update-bean-response.dto';

@Injectable()
export class BeanService {
  constructor(private readonly drizzleService: DrizzleService) {}

  async create(groupId: number, createBeanDto: CreateBeanDto): Promise<Bean> {
    const [createdBean] = await this.drizzleService.db
      .insert(databaseSchema.beans)
      .values({ ...createBeanDto, groupId })
      .returning();

    return { ...createdBean, extractions: [] };
  }

  findAll(groupId: number): Promise<Bean[]> {
    return this.drizzleService.db.query.beans.findMany({
      with: {
        extractions: {
          orderBy: (extractions, { desc }) => [desc(extractions.createdAt)],
        },
      },
      where: eq(databaseSchema.beans.groupId, groupId),
    });
  }

  async findOne(groupId: number, id: number): Promise<Bean> {
    const bean = await this.drizzleService.db.query.beans.findFirst({
      where: and(
        eq(databaseSchema.beans.id, id),
        eq(databaseSchema.beans.groupId, groupId),
      ),
      with: {
        extractions: {
          orderBy: (extractions, { desc }) => [desc(extractions.createdAt)],
        },
      },
    });

    if (!bean) {
      throw new NotFoundException();
    }

    return bean;
  }

  async update(
    groupId: number,
    id: number,
    updateBeanDto: UpdateBeanDto,
  ): Promise<UpdateBeanResponseDto> {
    const [updatedBean] = await this.drizzleService.db
      .update(databaseSchema.beans)
      .set(updateBeanDto)
      .where(
        and(
          eq(databaseSchema.beans.id, id),
          eq(databaseSchema.beans.groupId, groupId),
        ),
      )
      .returning();

    if (!updatedBean) {
      throw new NotFoundException();
    }

    return updatedBean;
  }

  async remove(groupId: number, id: number) {
    await this.drizzleService.db.transaction(async (tx) => {
      const existing = await tx.query.beans.findFirst({
        where: and(
          eq(databaseSchema.beans.id, id),
          eq(databaseSchema.beans.groupId, groupId),
        ),
      });

      if (!existing) {
        throw new NotFoundException();
      }

      await tx
        .delete(databaseSchema.extractions)
        .where(eq(databaseSchema.extractions.beanId, id));

      await tx
        .delete(databaseSchema.beans)
        .where(
          and(
            eq(databaseSchema.beans.id, id),
            eq(databaseSchema.beans.groupId, groupId),
          ),
        );
    });
  }
}

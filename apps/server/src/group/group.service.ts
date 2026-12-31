import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { DrizzleService } from '../database/drizzle.service';
import { databaseSchema } from '../database/database-schema';
import { eq } from 'drizzle-orm';
import { Group } from './entities/group.entity';
import { GroupResponseDto } from './dto/group-response.dto';

@Injectable()
export class GroupService {
  constructor(private readonly drizzleService: DrizzleService) {}

  toResponse(group: Group): GroupResponseDto {
    const { token: _token, ...response } = group;
    void _token;
    return response;
  }

  async create(createGroupDto: CreateGroupDto): Promise<Group> {
    const [createdGroup] = await this.drizzleService.db
      .insert(databaseSchema.groups)
      .values(createGroupDto)
      .returning();

    return createdGroup;
  }

  async findOne(id: number): Promise<Group> {
    const group = await this.drizzleService.db.query.groups.findFirst({
      where: eq(databaseSchema.groups.id, id),
    });

    if (!group) {
      throw new NotFoundException();
    }

    return group;
  }

  findByToken(token: string): Promise<Group | undefined> {
    return this.drizzleService.db.query.groups.findFirst({
      where: eq(databaseSchema.groups.token, token),
    });
  }

  async update(id: number, updateGroupDto: UpdateGroupDto): Promise<Group> {
    const [updatedGroup] = await this.drizzleService.db
      .update(databaseSchema.groups)
      .set(updateGroupDto)
      .where(eq(databaseSchema.groups.id, id))
      .returning();

    if (!updatedGroup) {
      throw new NotFoundException();
    }

    return updatedGroup;
  }

  async remove(id: number) {
    const [deletedGroup] = await this.drizzleService.db
      .delete(databaseSchema.groups)
      .where(eq(databaseSchema.groups.id, id))
      .returning();

    if (!deletedGroup) {
      throw new NotFoundException();
    }
  }

  async validateOrCreate(token: string) {
    if (!(await this.findByToken(token))) {
      await this.create({ token, name: '' });
    }
  }
}

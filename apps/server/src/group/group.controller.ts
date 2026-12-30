import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  ForbiddenException,
} from '@nestjs/common';
import { GroupService } from './group.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { GroupResponseDto } from './dto/group-response.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CurrentGroup } from '../auth/group.decorator';
import { AuthenticatedGroupDto } from './dto/authenticated-group.dto';

@ApiBearerAuth('defaultBearerAuth')
@Controller('api/group')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  private assertGroupOwnership(
    currentGroup: AuthenticatedGroupDto,
    id: number,
  ) {
    if (currentGroup.userId !== id) {
      throw new ForbiddenException();
    }
  }

  @Post()
  async create(
    @Body() createGroupDto: CreateGroupDto,
  ): Promise<GroupResponseDto> {
    const group = await this.groupService.create(createGroupDto);
    return this.groupService.toResponse(group);
  }

  @Get(':id')
  async findOne(
    @CurrentGroup() currentGroup: AuthenticatedGroupDto,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<GroupResponseDto> {
    this.assertGroupOwnership(currentGroup, id);
    const group = await this.groupService.findOne(id);
    return this.groupService.toResponse(group);
  }

  @Patch(':id')
  async update(
    @CurrentGroup() currentGroup: AuthenticatedGroupDto,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGroupDto: UpdateGroupDto,
  ): Promise<GroupResponseDto> {
    this.assertGroupOwnership(currentGroup, id);
    const group = await this.groupService.update(id, updateGroupDto);
    return this.groupService.toResponse(group);
  }

  @Delete(':id')
  remove(
    @CurrentGroup() currentGroup: AuthenticatedGroupDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    this.assertGroupOwnership(currentGroup, id);
    return this.groupService.remove(id);
  }
}

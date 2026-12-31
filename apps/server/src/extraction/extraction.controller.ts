import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ExtractionService } from './extraction.service';
import { CreateExtractionDto } from './dto/create-extraction.dto';
import { UpdateExtractionDto } from './dto/update-extraction.dto';
import { Extraction } from './entities/extraction.entity';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CurrentGroup } from '../auth/group.decorator';
import { AuthenticatedGroupDto } from '../group/dto/authenticated-group.dto';

@ApiBearerAuth('defaultBearerAuth')
@Controller('api/extraction')
export class ExtractionController {
  constructor(private readonly extractionService: ExtractionService) {}

  @Post(':beanId')
  create(
    @CurrentGroup() group: AuthenticatedGroupDto,
    @Param('beanId', ParseIntPipe) beanId: number,
    @Body() createExtractionDto: CreateExtractionDto,
  ): Promise<Extraction> {
    return this.extractionService.create(
      group.userId,
      beanId,
      createExtractionDto,
    );
  }

  @Get('for-bean/:beanId')
  findAllForBean(
    @CurrentGroup() group: AuthenticatedGroupDto,
    @Param('beanId', ParseIntPipe) beanId: number,
  ): Promise<Extraction[]> {
    return this.extractionService.findAllForBean(group.userId, beanId);
  }

  @Get(':id')
  findOne(
    @CurrentGroup() group: AuthenticatedGroupDto,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Extraction> {
    return this.extractionService.findOne(group.userId, id);
  }

  @Patch(':id')
  update(
    @CurrentGroup() group: AuthenticatedGroupDto,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateExtractionDto: UpdateExtractionDto,
  ): Promise<Extraction> {
    return this.extractionService.update(group.userId, id, updateExtractionDto);
  }

  @Delete(':id')
  remove(
    @CurrentGroup() group: AuthenticatedGroupDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.extractionService.remove(group.userId, id);
  }
}

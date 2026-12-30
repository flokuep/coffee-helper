import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import {
  extractionFlow,
  extractionProfile,
} from '../../database/database-schema';

export type ExtractionProfileValue =
  (typeof extractionProfile.enumValues)[number];
export type ExtractionFlowValue = (typeof extractionFlow.enumValues)[number];

export class CreateExtractionDto {
  @IsOptional()
  @IsNumber()
  @IsPositive()
  in?: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  out?: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  time?: number;

  @IsOptional()
  @IsNumber()
  grind?: number;

  @ApiPropertyOptional({ enum: extractionProfile.enumValues })
  @IsOptional()
  @IsIn(extractionProfile.enumValues)
  profile?: ExtractionProfileValue;

  @ApiPropertyOptional({ enum: extractionFlow.enumValues })
  @IsOptional()
  @IsIn(extractionFlow.enumValues)
  flow?: ExtractionFlowValue;

  @IsOptional()
  @IsString()
  nextExtractionHint?: string;

  @IsOptional()
  @IsString()
  barista?: string;
}

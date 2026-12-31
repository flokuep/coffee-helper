import { OmitType } from '@nestjs/swagger';
import { Bean } from '../entities/bean.entity';

export class UpdateBeanResponseDto extends OmitType(Bean, [
  'extractions' as const,
]) {}

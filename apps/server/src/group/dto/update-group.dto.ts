import { OmitType } from '@nestjs/swagger';
import { CreateGroupDto } from './create-group.dto';

export class UpdateGroupDto extends OmitType(CreateGroupDto, [
  'token' as const,
]) {}

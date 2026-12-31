import { OmitType } from '@nestjs/swagger';
import { Group } from '../entities/group.entity';

export class GroupResponseDto extends OmitType(Group, ['token' as const]) {}

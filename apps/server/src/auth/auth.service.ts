import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Group } from '../group/entities/group.entity';
import { GroupService } from '../group/group.service';

@Injectable()
export class AuthService {
  constructor(
    private groupService: GroupService,
    private jwtService: JwtService,
  ) {}

  async validateGroup(token: string): Promise<Group | null> {
    const group = await this.groupService.findByToken(token);
    return group ?? null;
  }

  async login(group: Pick<Group, 'id' | 'name'>) {
    const payload = { sub: group.id, id: group.id, name: group.name };
    return { accessToken: this.jwtService.sign(payload) };
  }
}

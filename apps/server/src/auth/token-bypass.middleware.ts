import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';

@Injectable()
export class TokenBypassMiddleware implements NestMiddleware {
  private readonly logger = new Logger(TokenBypassMiddleware.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
  ) {}

  async use(req: Request, _res: Response, next: NextFunction) {
    if (req.headers.authorization) {
      return next();
    }

    const token = this.configService.get<string>('GROUP_TOKEN');
    if (token) {
      const group = await this.authService.validateGroup(token);
      if (group) {
        const jwt = await this.authService.login(group);
        req.headers.authorization = `Bearer ${jwt.accessToken}`;
      } else {
        this.logger.error('Cannot find group for configured GROUP_TOKEN');
      }
    }

    next();
  }
}

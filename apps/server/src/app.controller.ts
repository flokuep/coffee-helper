import {
  Controller,
  Post,
  UseGuards,
  Request,
  Get,
  Redirect,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { TokenAuthGuard } from './auth/token-auth.guard';
import { AuthService } from './auth/auth.service';
import { Public } from './auth/jwt-auth.guard';
import { Group } from './group/entities/group.entity';

interface TokenAuthenticatedRequest extends ExpressRequest {
  user: Group;
}

@Controller()
export class AppController {
  constructor(private authService: AuthService) {}

  @Get('')
  @Public()
  @Redirect('/beans', 302)
  index() {}

  @UseGuards(TokenAuthGuard)
  @Public()
  @Post('auth/login')
  async login(@Request() req: TokenAuthenticatedRequest) {
    return this.authService.login(req.user);
  }

  @Post('auth/logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  logout() {
    // JWT authentication is stateless; clients discard the access token.
  }
}

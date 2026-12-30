import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { GroupModule } from '../group/group.module';
import { PassportModule } from '@nestjs/passport';
import { TokenStrategy } from './token.strategy';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { getJwtSecret } from './constants';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    ConfigModule,
    GroupModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): JwtModuleOptions => ({
        secret: getJwtSecret(configService),
        signOptions: {
          expiresIn: (configService.get<string>('JWT_EXPIRES_IN') ??
            '7d') as JwtModuleOptions['signOptions']['expiresIn'],
        },
      }),
    }),
  ],
  providers: [AuthService, TokenStrategy, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}

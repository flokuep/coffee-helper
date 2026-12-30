import {
  Logger,
  MiddlewareConsumer,
  Module,
  NestModule,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as Joi from 'joi';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BeanModule } from './bean/bean.module';
import { DatabaseModule } from './database/database.module';
import { ExtractionModule } from './extraction/extraction.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { GroupModule } from './group/group.module';
import { TokenBypassMiddleware } from './auth/token-bypass.middleware';
import { GroupService } from './group/group.service';
import { FrontendMiddleware } from './middlewares/FrontendMiddleware';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: Joi.object({
        PORT: Joi.number().port().default(3000),
        GROUP_TOKEN: Joi.string().optional(),
        JWT_SECRET: Joi.string().min(32).optional(),
        JWT_EXPIRES_IN: Joi.string().default('7d'),
        POSTGRES_HOST: Joi.string().required(),
        POSTGRES_PORT: Joi.number().port().required(),
        POSTGRES_USER: Joi.string().required(),
        POSTGRES_PASSWORD: Joi.string().required(),
        POSTGRES_DB: Joi.string().required(),
        POSTGRES_SSL: Joi.boolean().required(),
      }),
    }),
    DatabaseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        host: configService.get<string>('POSTGRES_HOST'),
        port: configService.get<number>('POSTGRES_PORT'),
        user: configService.get<string>('POSTGRES_USER'),
        password: configService.get<string>('POSTGRES_PASSWORD'),
        database: configService.get<string>('POSTGRES_DB'),
        ssl: configService.get<boolean>('POSTGRES_SSL'),
      }),
    }),
    ExtractionModule,
    BeanModule,
    GroupModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule implements NestModule, OnApplicationBootstrap {
  private readonly logger = new Logger(AppModule.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly groupService: GroupService,
  ) {}

  async onApplicationBootstrap() {
    const token = this.configService.get<string>('GROUP_TOKEN');
    if (token) {
      this.logger.log('Ensuring group for configured GROUP_TOKEN exists');
      await this.groupService.validateOrCreate(token);
    }
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TokenBypassMiddleware).forRoutes('api/*path');
    consumer.apply(FrontendMiddleware).forRoutes('*path');
  }
}

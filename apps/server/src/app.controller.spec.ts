import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AuthService } from './auth/auth.service';
import { Group } from './group/entities/group.entity';

describe('AppController', () => {
  let appController: AppController;
  const authServiceMock = {
    login: jest.fn<any>(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AuthService,
          useValue: authServiceMock,
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  it('should be defined', () => {
    expect(appController).toBeDefined();
  });

  it('should delegate login to AuthService', async () => {
    const group: Group = {
      id: 1,
      name: 'Home',
      token: 'secret-token',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    authServiceMock.login.mockResolvedValue({ accessToken: 'jwt-token' });

    const result = await appController.login({ user: group } as any);

    expect(authServiceMock.login).toHaveBeenCalledWith(group);
    expect(result).toEqual({ accessToken: 'jwt-token' });
  });

  it('should handle stateless logout without throwing', () => {
    expect(() => appController.logout()).not.toThrow();
  });
});

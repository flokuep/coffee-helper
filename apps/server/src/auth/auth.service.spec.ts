import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { GroupService } from '../group/group.service';

describe('AuthService', () => {
  let service: AuthService;
  const groupServiceMock = {
    findByToken: jest.fn<any>(),
  };
  const jwtServiceMock = {
    sign: jest.fn<any>(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: GroupService, useValue: groupServiceMock },
        { provide: JwtService, useValue: jwtServiceMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should validate existing group by token', async () => {
    const group = {
      id: 1,
      name: 'Roasters',
      token: 'super-secret',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    groupServiceMock.findByToken.mockResolvedValue(group);

    await expect(service.validateGroup('super-secret')).resolves.toEqual(group);
  });

  it('should return null when token is invalid', async () => {
    groupServiceMock.findByToken.mockResolvedValue(undefined);

    await expect(service.validateGroup('bad')).resolves.toBeNull();
  });

  it('should not include group token in JWT payload', async () => {
    jwtServiceMock.sign.mockReturnValue('signed-jwt');

    const result = await service.login({ id: 42, name: 'Roasters' });

    expect(jwtServiceMock.sign).toHaveBeenCalledWith({
      sub: 42,
      id: 42,
      name: 'Roasters',
    });
    expect(result).toEqual({ accessToken: 'signed-jwt' });
  });
});

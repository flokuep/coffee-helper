import { jest } from '@jest/globals';
import { ForbiddenException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { GroupController } from './group.controller';
import { GroupService } from './group.service';

describe('GroupController', () => {
  let controller: GroupController;
  const groupServiceMock = {
    create: jest.fn<any>(),
    findOne: jest.fn<any>(),
    update: jest.fn<any>(),
    remove: jest.fn<any>(),
    toResponse: jest.fn<any>(({ token: _token, ...rest }: any) => {
      void _token;
      return rest;
    }),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GroupController],
      providers: [{ provide: GroupService, useValue: groupServiceMock }],
    }).compile();

    controller = module.get<GroupController>(GroupController);
  });

  it('should forbid accessing another group', async () => {
    await expect(
      controller.findOne({ userId: 1, username: 'A' }, 2),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('should omit token from findOne response', async () => {
    groupServiceMock.findOne.mockResolvedValue({
      id: 1,
      name: 'Home',
      token: 'secret',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const result = await controller.findOne({ userId: 1, username: 'Home' }, 1);
    expect(result).not.toHaveProperty('token');
    expect(result.name).toBe('Home');
  });
});

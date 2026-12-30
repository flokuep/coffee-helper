import { jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DrizzleService } from '../database/drizzle.service';
import { GroupService } from './group.service';

describe('GroupService', () => {
  let service: GroupService;
  const findFirstMock = jest.fn<any>();
  const deleteReturningMock = jest.fn<any>();
  const insertReturningMock = jest.fn<any>();

  const dbMock = {
    query: {
      groups: {
        findFirst: findFirstMock,
      },
    },
    insert: jest.fn().mockReturnValue({
      values: jest.fn().mockReturnValue({
        returning: insertReturningMock,
      }),
    }),
    delete: jest.fn().mockReturnValue({
      where: jest.fn().mockReturnValue({
        returning: deleteReturningMock,
      }),
    }),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GroupService,
        { provide: DrizzleService, useValue: { db: dbMock } },
      ],
    }).compile();

    service = module.get<GroupService>(GroupService);
  });

  it('should throw NotFoundException when removing a missing group', async () => {
    deleteReturningMock.mockResolvedValue([]);

    await expect(service.remove(999)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('should create group in validateOrCreate when token is missing', async () => {
    findFirstMock.mockResolvedValue(undefined);
    insertReturningMock.mockResolvedValue([
      {
        id: 1,
        name: '',
        token: 'new-token',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    await service.validateOrCreate('new-token');
    expect(dbMock.insert).toHaveBeenCalledTimes(1);
  });

  it('should strip token in toResponse', () => {
    const response = service.toResponse({
      id: 1,
      name: 'Home',
      token: 'secret-token',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    expect(response).not.toHaveProperty('token');
    expect(response.id).toBe(1);
  });
});

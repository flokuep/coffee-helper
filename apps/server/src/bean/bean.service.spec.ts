import { jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DrizzleService } from '../database/drizzle.service';
import { BeanService } from './bean.service';

describe('BeanService', () => {
  let service: BeanService;
  const findFirstMock = jest.fn<any>();
  const findManyMock = jest.fn<any>();
  const insertMock = jest.fn<any>();
  const updateMock = jest.fn<any>();
  const deleteMock = jest.fn<any>();
  const transactionMock = jest.fn<any>();

  const dbMock = {
    query: {
      beans: {
        findFirst: findFirstMock,
        findMany: findManyMock,
      },
    },
    insert: insertMock,
    update: updateMock,
    delete: deleteMock,
    transaction: transactionMock,
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BeanService,
        { provide: DrizzleService, useValue: { db: dbMock } },
      ],
    }).compile();

    service = module.get<BeanService>(BeanService);
  });

  it('should throw NotFoundException when bean does not exist in group', async () => {
    findFirstMock.mockResolvedValue(undefined);

    await expect(service.findOne(1, 999)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('should delete child extractions before bean inside a transaction', async () => {
    const txDeleteWhere = jest.fn<any>().mockResolvedValue(undefined);
    const tx = {
      query: {
        beans: {
          findFirst: jest.fn<any>().mockResolvedValue({ id: 10, groupId: 1 }),
        },
      },
      delete: jest.fn<any>().mockReturnValue({ where: txDeleteWhere }),
    };
    transactionMock.mockImplementation(async (cb: (client: typeof tx) => any) =>
      cb(tx),
    );

    await service.remove(1, 10);

    expect(transactionMock).toHaveBeenCalledTimes(1);
    expect(tx.delete).toHaveBeenCalledTimes(2);
  });

  it('should throw NotFoundException when removing a bean not owned by group', async () => {
    const tx = {
      query: {
        beans: {
          findFirst: jest.fn<any>().mockResolvedValue(undefined),
        },
      },
      delete: jest.fn<any>(),
    };
    transactionMock.mockImplementation(async (cb: (client: typeof tx) => any) =>
      cb(tx),
    );

    await expect(service.remove(1, 10)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(tx.delete).not.toHaveBeenCalled();
  });
});

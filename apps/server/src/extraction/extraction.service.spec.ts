import { jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DrizzleService } from '../database/drizzle.service';
import { ExtractionService } from './extraction.service';

describe('ExtractionService', () => {
  let service: ExtractionService;
  const beansFindFirstMock = jest.fn<any>();
  const extractionsFindManyMock = jest.fn<any>();
  const selectLimitMock = jest.fn<any>();
  const updateReturningMock = jest.fn<any>();
  const updateSetMock = jest.fn<any>();

  const dbMock = {
    query: {
      beans: { findFirst: beansFindFirstMock },
      extractions: { findMany: extractionsFindManyMock },
    },
    select: jest.fn().mockReturnValue({
      from: jest.fn().mockReturnValue({
        innerJoin: jest.fn().mockReturnValue({
          where: jest.fn().mockReturnValue({
            limit: selectLimitMock,
          }),
        }),
      }),
    }),
    update: jest.fn().mockReturnValue({
      set: updateSetMock.mockReturnValue({
        where: jest.fn().mockReturnValue({
          returning: updateReturningMock,
        }),
      }),
    }),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExtractionService,
        { provide: DrizzleService, useValue: { db: dbMock } },
      ],
    }).compile();

    service = module.get<ExtractionService>(ExtractionService);
  });

  it('should throw NotFoundException when creating extraction for another group bean', async () => {
    beansFindFirstMock.mockResolvedValue(undefined);

    await expect(service.create(1, 99, { grind: 3 })).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('should throw NotFoundException when reading extraction owned by another group', async () => {
    selectLimitMock.mockResolvedValue([]);

    await expect(service.findOne(1, 42)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('should not overwrite omitted profile or flow fields during partial update', async () => {
    selectLimitMock.mockResolvedValue([
      { extraction: { id: 42, profile: 'perfect', flow: 'slow' } },
    ]);
    updateReturningMock.mockResolvedValue([
      { id: 42, grind: 4, profile: 'perfect', flow: 'slow' },
    ]);

    await service.update(1, 42, { grind: 4 });

    expect(updateSetMock).toHaveBeenCalledWith({ grind: 4 });
  });
});

import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { ExtractionController } from './extraction.controller';
import { ExtractionService } from './extraction.service';

describe('ExtractionController', () => {
  let controller: ExtractionController;
  const extractionServiceMock = {
    create: jest.fn(),
    findAllForBean: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExtractionController],
      providers: [
        { provide: ExtractionService, useValue: extractionServiceMock },
      ],
    }).compile();

    controller = module.get<ExtractionController>(ExtractionController);
  });

  it('should scope all operations by authenticated group id', () => {
    const group = { userId: 5, username: 'Home' };

    controller.create(group, 10, { grind: 2 });
    expect(extractionServiceMock.create).toHaveBeenCalledWith(5, 10, {
      grind: 2,
    });

    controller.findAllForBean(group, 10);
    expect(extractionServiceMock.findAllForBean).toHaveBeenCalledWith(5, 10);

    controller.findOne(group, 20);
    expect(extractionServiceMock.findOne).toHaveBeenCalledWith(5, 20);

    controller.update(group, 20, { grind: 2.5 });
    expect(extractionServiceMock.update).toHaveBeenCalledWith(5, 20, {
      grind: 2.5,
    });

    controller.remove(group, 20);
    expect(extractionServiceMock.remove).toHaveBeenCalledWith(5, 20);
  });
});

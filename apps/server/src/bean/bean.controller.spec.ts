import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { BeanController } from './bean.controller';
import { BeanService } from './bean.service';

describe('BeanController', () => {
  let controller: BeanController;
  const beanServiceMock = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BeanController],
      providers: [{ provide: BeanService, useValue: beanServiceMock }],
    }).compile();

    controller = module.get<BeanController>(BeanController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should pass authenticated group id to service methods', () => {
    const group = { userId: 7, username: 'Home' };
    controller.findAll(group);
    expect(beanServiceMock.findAll).toHaveBeenCalledWith(7);

    controller.findOne(group, 3);
    expect(beanServiceMock.findOne).toHaveBeenCalledWith(7, 3);

    controller.remove(group, 3);
    expect(beanServiceMock.remove).toHaveBeenCalledWith(7, 3);
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { StudentsResolver } from './students.resolver.js';
import { StudentsService } from './students.service.js';

describe('StudentsResolver', () => {
  let resolver: StudentsResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StudentsResolver, StudentsService],
    }).compile();

    resolver = module.get<StudentsResolver>(StudentsResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});

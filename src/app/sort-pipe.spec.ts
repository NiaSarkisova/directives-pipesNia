import { TestBed } from '@angular/core/testing';

import { SortPipe } from './sort-pipe';

describe('SortPipe', () => {
  let service: SortPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SortPipe);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { HighlightPipe } from './highlight-pipe';

describe('HighlightPipe', () => {
  let service: HighlightPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HighlightPipe);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { Mouse } from './mouse';

describe('Mouse', () => {
  let service: Mouse;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mouse);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

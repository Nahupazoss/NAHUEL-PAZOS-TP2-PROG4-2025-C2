import { TestBed } from '@angular/core/testing';

import { TokenTimer } from './token-timer';

describe('TokenTimer', () => {
  let service: TokenTimer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenTimer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

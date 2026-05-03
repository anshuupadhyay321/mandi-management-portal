import { TestBed } from '@angular/core/testing';

import { MandiServiceTs } from './mandi.service.ts';

describe('MandiServiceTs', () => {
  let service: MandiServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MandiServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { Todocrud2Service } from './todocrud2.service';

describe('Todocrud2Service', () => {
  let service: Todocrud2Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Todocrud2Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

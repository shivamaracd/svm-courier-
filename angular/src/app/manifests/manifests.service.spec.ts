import { TestBed } from '@angular/core/testing';

import { ManifestsService } from './manifests.service';

describe('ManifestsService', () => {
  let service: ManifestsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ManifestsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

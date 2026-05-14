import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManifestToBranchComponent } from './manifest-to-branch.component';

describe('ManifestToBranchComponent', () => {
  let component: ManifestToBranchComponent;
  let fixture: ComponentFixture<ManifestToBranchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManifestToBranchComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManifestToBranchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

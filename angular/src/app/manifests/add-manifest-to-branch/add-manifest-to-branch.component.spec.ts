import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddManifestToBranchComponent } from './add-manifest-to-branch.component';

describe('AddManifestToBranchComponent', () => {
  let component: AddManifestToBranchComponent;
  let fixture: ComponentFixture<AddManifestToBranchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddManifestToBranchComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddManifestToBranchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

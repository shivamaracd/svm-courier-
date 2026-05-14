import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddManifestToForworderComponent } from './add-manifest-to-forworder.component';

describe('AddManifestToForworderComponent', () => {
  let component: AddManifestToForworderComponent;
  let fixture: ComponentFixture<AddManifestToForworderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddManifestToForworderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddManifestToForworderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

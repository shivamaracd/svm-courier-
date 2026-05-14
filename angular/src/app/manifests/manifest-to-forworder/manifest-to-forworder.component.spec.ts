import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManifestToForworderComponent } from './manifest-to-forworder.component';

describe('ManifestToForworderComponent', () => {
  let component: ManifestToForworderComponent;
  let fixture: ComponentFixture<ManifestToForworderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManifestToForworderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManifestToForworderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

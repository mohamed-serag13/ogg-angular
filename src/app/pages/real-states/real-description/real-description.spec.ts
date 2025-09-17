import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealDescription } from './real-description';

describe('RealDescription', () => {
  let component: RealDescription;
  let fixture: ComponentFixture<RealDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RealDescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RealDescription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopsDescription } from './shops-description';

describe('ShopsDescription', () => {
  let component: ShopsDescription;
  let fixture: ComponentFixture<ShopsDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopsDescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopsDescription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

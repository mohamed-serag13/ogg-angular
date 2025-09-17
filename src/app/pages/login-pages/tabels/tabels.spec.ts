import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tabels } from './tabels';

describe('Tabels', () => {
  let component: Tabels;
  let fixture: ComponentFixture<Tabels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tabels]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tabels);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

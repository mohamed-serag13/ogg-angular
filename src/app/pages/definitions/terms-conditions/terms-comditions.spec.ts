import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermsComditions } from './terms-comditions';

describe('TermsComditions', () => {
  let component: TermsComditions;
  let fixture: ComponentFixture<TermsComditions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermsComditions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TermsComditions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampainesSingle } from './campaines-single';

describe('CampainesSingle', () => {
  let component: CampainesSingle;
  let fixture: ComponentFixture<CampainesSingle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampainesSingle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampainesSingle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

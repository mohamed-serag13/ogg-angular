import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampainesDescription } from './campaines-description';

describe('CampainesDescription', () => {
  let component: CampainesDescription;
  let fixture: ComponentFixture<CampainesDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampainesDescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampainesDescription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

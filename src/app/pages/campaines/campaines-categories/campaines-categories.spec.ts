import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampainesCategories } from './campaines-categories';

describe('CampainesCategories', () => {
  let component: CampainesCategories;
  let fixture: ComponentFixture<CampainesCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampainesCategories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampainesCategories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

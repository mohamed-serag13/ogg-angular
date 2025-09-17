import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleArticle } from './single-article';

describe('SingleArticle', () => {
  let component: SingleArticle;
  let fixture: ComponentFixture<SingleArticle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleArticle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingleArticle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

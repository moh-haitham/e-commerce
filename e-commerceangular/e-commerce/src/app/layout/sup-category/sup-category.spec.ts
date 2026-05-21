import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupCategory } from './sup-category';

describe('SupCategory', () => {
  let component: SupCategory;
  let fixture: ComponentFixture<SupCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupCategory],
    }).compileComponents();

    fixture = TestBed.createComponent(SupCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

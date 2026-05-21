import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productdash } from './productdash';

describe('Productdash', () => {
  let component: Productdash;
  let fixture: ComponentFixture<Productdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productdash],
    }).compileComponents();

    fixture = TestBed.createComponent(Productdash);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testomonial } from './testomonial';

describe('Testomonial', () => {
  let component: Testomonial;
  let fixture: ComponentFixture<Testomonial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testomonial],
    }).compileComponents();

    fixture = TestBed.createComponent(Testomonial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Orderclient } from './orderclient';

describe('Orderclient', () => {
  let component: Orderclient;
  let fixture: ComponentFixture<Orderclient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Orderclient],
    }).compileComponents();

    fixture = TestBed.createComponent(Orderclient);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

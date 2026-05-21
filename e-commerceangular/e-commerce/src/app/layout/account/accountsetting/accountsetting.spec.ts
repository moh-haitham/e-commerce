import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accountsetting } from './accountsetting';

describe('Accountsetting', () => {
  let component: Accountsetting;
  let fixture: ComponentFixture<Accountsetting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accountsetting],
    }).compileComponents();

    fixture = TestBed.createComponent(Accountsetting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

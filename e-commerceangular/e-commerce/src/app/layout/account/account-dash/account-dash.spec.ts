import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountDash } from './account-dash';

describe('AccountDash', () => {
  let component: AccountDash;
  let fixture: ComponentFixture<AccountDash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountDash],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountDash);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

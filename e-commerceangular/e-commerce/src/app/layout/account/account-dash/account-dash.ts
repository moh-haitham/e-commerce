import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/service/auth-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-account-dash',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './account-dash.html',
  styleUrl: './account-dash.css',
})
export class AccountDash implements OnInit, OnDestroy {
  userName: string = '';
  private subs = new Subscription();

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.subs.add(
      this.authService.getUserStatus().subscribe((user) => {
        if (user) {
          this.userName = user.name || 'Valued Client';
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/service/auth-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {
  adminName: string = 'Administrator';
  private sub = new Subscription();

  constructor(private _auth: AuthService) {}

  ngOnInit(): void {
    this.sub.add(
      this._auth.getUserStatus().subscribe((user) => {
        if (user) {
          this.adminName = user.name || 'Admin';
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  logout(): void {
    this._auth.logout();
  }
}


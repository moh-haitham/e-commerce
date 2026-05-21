import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header';
import { Footer } from './shared/footer/footer';


@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,HeaderComponent,Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, ToastMessage } from '../../service/toast.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-toasts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.css'
})
export class ToastContainerComponent implements OnInit {
  toasts$!: Observable<ToastMessage[]>;

  constructor(private _toastService: ToastService) {}

  ngOnInit(): void {
    this.toasts$ = this._toastService.toasts$;
  }

  remove(id: number) {
    this._toastService.remove(id);
  }
}

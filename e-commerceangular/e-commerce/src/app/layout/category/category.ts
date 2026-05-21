import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/service/product-service';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterLink],
    templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {
  categories: any[] = [];

  constructor(private _productService: ProductService) {}

  ngOnInit(): void {
    this._productService.getCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
      error: (err) => console.error('Error loading categories', err),
    });
  }
}

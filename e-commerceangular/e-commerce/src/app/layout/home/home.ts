import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/service/product-service';
import { Iproduct, IHomeCollectionsRes } from '../../core/models/product.model';
import { Product } from '../product-list/product/product';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, Product],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit, OnDestroy {
  staticURL = environment.staticFilesURL;

  newArrivalsProducts: Iproduct[] = [];
  topFiveProducts: Iproduct[] = [];
  categoriesList: any[] = [];

  currentSlide = 0;
  slideInterval: any;
  slides = [
    {
      image:
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600',
      title: 'Dressed in Silence',
      tag: 'SPRING / SUMMER 2026',
    },
    {
      image:
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600',
      title: 'Beyond Fashion',
      tag: 'EXCLUSIVE EDITORIALS',
    },
  ];

  currentTesti = 0;
  testiInterval: any;
  testimonials = [
    {
      quote: 'The quality of craftsmanship is unparalleled.',
      author: 'Alexandra V.',
    },
    { quote: 'Minimalism at its finest.', author: 'Marcus K.' },
    { quote: 'Exceptional fabric quality.', author: 'Elena R.' },
  ];

  constructor(
    private _productService: ProductService,
    private _cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.startAutoSlide();
    this.startTestiSlide();
    this.loadHomeContent();
  }

  loadHomeContent() {
    this._productService.getHomeCollections().subscribe({
      next: (res: any) => {
        if (res && res.data) {
          this.newArrivalsProducts = res.data.newArrivals || [];
          this.topFiveProducts = res.data.topFive || [];
          this._cdr.detectChanges();
        }
      },
    });
    this._productService.getCategories().subscribe({
      next: (res: any) => {
        this.categoriesList = res.data || [];
        this._cdr.detectChanges();
      },
      error: (err: any) => console.error('Error fetching categories:', err),
    });
  }
  startAutoSlide() {
    this.slideInterval = setInterval(() => this.nextSlide(), 6000);
  }
  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }
  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  startTestiSlide() {
    this.testiInterval = setInterval(() => this.nextTesti(), 5000);
  }
  nextTesti() {
    this.currentTesti = (this.currentTesti + 1) % this.testimonials.length;
  }
  prevTesti() {
    this.currentTesti =
      (this.currentTesti - 1 + this.testimonials.length) %
      this.testimonials.length;
  }
  setTesti(index: number) {
    this.currentTesti = index;
  }

  ngOnDestroy() {
    if (this.slideInterval) clearInterval(this.slideInterval);
    if (this.testiInterval) clearInterval(this.testiInterval);
  }
}

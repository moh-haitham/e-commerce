import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
export interface ISubCategory {
  _id: string;
  title: string;
  categoryId?: {
    _id: string;
    title: string;
  };
  isActive: boolean;
  isDeleted: boolean;
}

export interface ISubCategoryResponse {
  message: string;
  data: ISubCategory[];
}

@Component({
  selector: 'app-subcategory',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sup-category.html',
  styleUrl: './sup-category.css',
})
export class SubCategory implements OnInit, OnDestroy {
  subCategories: ISubCategory[] = [];
  categoryTitle: string = 'Collections';
  private destroy$ = new Subject<void>();

  constructor(private _route: ActivatedRoute) {}

  ngOnInit(): void {
    this._route.data.pipe(takeUntil(this.destroy$)).subscribe({
      next: (resolvedData) => {
        const response = resolvedData[
          'subCategoryData'
        ] as ISubCategoryResponse;

        if (response && response.data) {
          this.subCategories = response.data;
          const catId = this._route.snapshot.paramMap.get('id');
          if (catId && this.subCategories.length > 0) {
            this.categoryTitle =
              this.subCategories[0].categoryId?.title || 'Collections';
          } else {
            this.categoryTitle = 'All Collections';
          }
        }
      },
      error: (err) => console.error('Error handling resolved route data:', err),
    });
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

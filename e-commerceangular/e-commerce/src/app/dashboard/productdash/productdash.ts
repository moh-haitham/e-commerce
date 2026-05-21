import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { DashboardApiService } from '../../core/service/dashboard-api.service';
import { ToastService } from '../../core/service/toast.service';

@Component({
  selector: 'app-productdash',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './productdash.html',
  styleUrl: './productdash.css',
})
export class Productdash implements OnInit {
  productForm!: FormGroup;
  categories: any[] = [];
  subCategories: any[] = [];
  filteredSubCategories: any[] = [];
  products: any[] = [];
  selectedFiles: File[] = [];
  imagePreviews: string[] = [];
  newCategoryName = new FormControl('', [Validators.required]);
  newSubCategoryName = new FormControl('', [Validators.required]);
  newSubCategoryParent = new FormControl('', [Validators.required]);
  searchProductId = new FormControl('');
  selectedQuickProduct: any = null;

  isEditing = false;
  editingProductId: string | null = null;

  constructor(
    private _api: DashboardApiService,
    private _toast: ToastService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadInitialData();
  }

  initForm(): void {
    this.productForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      price: new FormControl('', [Validators.required, Validators.min(0.01)]),
      category: new FormControl('', [Validators.required]),
      subcategory: new FormControl('', [Validators.required]),
      stock: new FormControl('', [Validators.required, Validators.min(0)]),
      description: new FormControl('', [Validators.required, Validators.minLength(10)]),
    });
    this.productForm.get('category')?.valueChanges.subscribe(catId => {
      this.productForm.get('subcategory')?.setValue('');
      this.filterSubCategories(catId);
    });
  }

  loadInitialData(): void {
    this._api.getCategories().subscribe({
      next: (res) => this.categories = res.data || [],
      error: () => this._toast.error('Failed to load categories')
    });
    this._api.getSubCategories().subscribe({
      next: (res) => this.subCategories = res.data || [],
      error: () => this._toast.error('Failed to load subcategories')
    });
    this.loadProducts();
  }

  loadProducts(): void {
    this._api.getProducts().subscribe({
      next: (res) => this.products = res.data || [],
      error: () => this._toast.error('Failed to load products list')
    });
  }

  filterSubCategories(categoryId: string): void {
    if (!categoryId) {
      this.filteredSubCategories = [];
      return;
    }
    this.filteredSubCategories = this.subCategories.filter(sub => {
      if (!sub.categoryId) return false;
      const subCatId = typeof sub.categoryId === 'object' ? sub.categoryId._id : sub.categoryId;
      return String(subCatId) === String(categoryId);
    });
  }

  onFileChange(event: any): void {
    const files = event.target.files;
    if (files) {
      if (files.length + this.selectedFiles.length > 5) {
        this._toast.warning('You can upload a maximum of 5 images');
        return;
      }

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        this.selectedFiles.push(file);
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.imagePreviews.push(e.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  }

  removeSelectedPhoto(index: number): void {
    this.selectedFiles.splice(index, 1);
    this.imagePreviews.splice(index, 1);
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      this._toast.warning('Please complete the required product details');
      return;
    }

    const formVal = this.productForm.value;
    const formData = new FormData();
    formData.append('name', formVal.name);
    formData.append('price', formVal.price.toString());
    formData.append('categoryId', formVal.category);
    formData.append('subcategoryId', formVal.subcategory);
    formData.append('stock', formVal.stock.toString());
    formData.append('description', formVal.description);

    this.selectedFiles.forEach((file) => {
      formData.append('images', file);
    });

    if (this.isEditing && this.editingProductId) {
      this._api.updateProduct(this.editingProductId, formData).subscribe({
        next: () => {
          this._toast.success('Product updated successfully');
          this.discardForm();
          this.loadProducts();
        },
        error: (err) => {
          const errMsg = err.error?.message || 'Failed to update product';
          this._toast.error(errMsg);
        }
      });
    } else {
      if (this.selectedFiles.length === 0) {
        this._toast.warning('Please upload at least one product photo');
        return;
      }

      this._api.createProduct(formData).subscribe({
        next: () => {
          this._toast.success('Product created successfully');
          this.discardForm();
          this.loadProducts();
        },
        error: (err) => {
          const errMsg = err.error?.message || 'Failed to create product';
          this._toast.error(errMsg);
        }
      });
    }
  }

  editProduct(product: any): void {
    this.isEditing = true;
    this.editingProductId = product._id;

    const catId = product.categoryId?._id || product.categoryId;
    this.filterSubCategories(catId);

    this.productForm.patchValue({
      name: product.name,
      price: product.price,
      category: catId,
      stock: product.stock,
      description: product.description,
    });
    setTimeout(() => {
      this.productForm.patchValue({
        subcategory: product.subcategoryId?._id || product.subcategoryId,
      });
    }, 0);
    this.imagePreviews = product.images ? product.images.map((img: string) => img.startsWith('http') ? img : `http://localhost:3000/api/v1/product${img}`) : [];
    this.selectedFiles = []; 
  }

  deleteProduct(productId: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this._api.deleteProduct(productId).subscribe({
        next: () => {
          this._toast.success('Product deleted successfully');
          this.loadProducts();
        },
        error: () => this._toast.error('Failed to delete product')
      });
    }
  }

  discardForm(): void {
    this.isEditing = false;
    this.editingProductId = null;
    this.productForm.reset();
    this.selectedFiles = [];
    this.imagePreviews = [];
  }

  addCategory(): void {
    if (this.newCategoryName.invalid) {
      this.newCategoryName.markAsTouched();
      return;
    }
    const name = this.newCategoryName.value!;
    this._api.addCategory(name).subscribe({
      next: (res) => {
        this._toast.success('Category added successfully');
        this.categories.push(res.data);
        this.newCategoryName.reset();
      },
      error: (err) => this._toast.error(err.error?.message || 'Failed to add category')
    });
  }

  deleteCategory(id: string): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this._api.deleteCategory(id).subscribe({
        next: () => {
          this._toast.success('Category removed successfully');
          this.categories = this.categories.filter(c => c._id !== id);
        },
        error: () => this._toast.error('Failed to delete category')
      });
    }
  }
  addSubCategory(): void {
    if (this.newSubCategoryName.invalid || this.newSubCategoryParent.invalid) {
      this.newSubCategoryName.markAsTouched();
      this.newSubCategoryParent.markAsTouched();
      return;
    }
    const name = this.newSubCategoryName.value!;
    const parentId = this.newSubCategoryParent.value!;

    this._api.addSubCategory(name, parentId).subscribe({
      next: (res) => {
        this._toast.success('Sub-Category added successfully');
        this.subCategories.push(res.data);
        this.newSubCategoryName.reset();
        this.newSubCategoryParent.reset();
        const currentCat = this.productForm.get('category')?.value;
        if (currentCat) {
          this.filterSubCategories(currentCat);
        }
      },
      error: (err) => this._toast.error(err.error?.message || 'Failed to add sub-category')
    });
  }

  deleteSubCategory(id: string): void {
    if (confirm('Are you sure you want to delete this sub-category?')) {
      this._api.deleteSubCategory(id).subscribe({
        next: () => {
          this._toast.success('Sub-Category removed successfully');
          this.subCategories = this.subCategories.filter(s => s._id !== id);
          const currentCat = this.productForm.get('category')?.value;
          if (currentCat) {
            this.filterSubCategories(currentCat);
          }
        },
        error: () => this._toast.error('Failed to delete sub-category')
      });
    }
  }
  checkQuickProduct(): void {
    const searchId = this.searchProductId.value?.trim();
    if (!searchId) {
      this._toast.warning('Please enter a Product ID');
      return;
    }

    const found = this.products.find(p => p._id === searchId || p.slug === searchId || p.name.toLowerCase().includes(searchId.toLowerCase()));
    if (found) {
      this.selectedQuickProduct = found;
      this._toast.success('Product details loaded');
    } else {
      this.selectedQuickProduct = null;
      this._toast.error('Product not found');
    }
  }

  toggleQuickProductStatus(): void {
    if (!this.selectedQuickProduct) return;
    const currentIsActive = this.selectedQuickProduct.isActive !== false;
    const newStatus = !currentIsActive;
    this._toast.info('Status updated locally');
    this.selectedQuickProduct.isActive = newStatus;
  }
}

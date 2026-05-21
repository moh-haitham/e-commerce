import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IHomeCollectionsRes, IproductRes, IproductsRes } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiURL = `${environment.apiURL}/product`;

  constructor(private _http: HttpClient) { }

  getproducts(): Observable<IproductsRes> {
    return this._http.get<IproductsRes>(this.apiURL);
  }
getProductsByCategory(catId: string): Observable<IproductsRes> {
    const params = new HttpParams().set('category', catId);
    return this._http.get<IproductsRes>(this.apiURL, { params });
  }

  getproductDetails(slug: string): Observable<IproductRes> {
    return this._http.get<IproductRes>(`${this.apiURL}/details/${slug}`);
  }

  getRelatedProducts(
    categoryId: string,
    currentProductId: string,
  ): Observable<IproductsRes> {
    const params = new HttpParams()
      .set('category', categoryId)
      .set('excludeId', currentProductId);
    return this._http.get<IproductsRes>(`${this.apiURL}/related`, { params });
  }

  getCategories(): Observable<{ message: string; data: any[] }> {
    return this._http.get<{ message: string; data: any[] }>(
      `${environment.apiURL}/category`,
    );
  }
  getHomeCollections(): Observable<IHomeCollectionsRes> {
    return this._http.get<IHomeCollectionsRes>(
      `${this.apiURL}/home-collections`,
    );
  }
  getAllSubCategories() {
    return this._http.get(`${environment.apiURL}/subcategory`);
  }
  getSubCategoriesByCatId(categoryId: string) {
    return this._http.get(
      `${environment.apiURL}/subcategory/category/${categoryId}`,
    );
  }
}

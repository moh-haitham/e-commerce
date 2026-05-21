import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { SubCategory } from './layout/sup-category/sup-category';
import { ProductDetails } from './layout/product-details/product-details';
import { Account } from './layout/account/account';
import { Accountsetting } from './layout/account/accountsetting/accountsetting';
import { Orderhistory } from './layout/account/orderhistory/orderhistory';
import { Address } from './layout/account/address/address';
import { Support } from './layout/account/support/support';
import { Dashboard } from './dashboard/dashboard';
import { Ads } from './dashboard/ads/ads';
import { Orderclient } from './layout/orderclient/orderclient';
import { Order } from './dashboard/order/order';
import { HeaderComponent } from './layout/shared/header/header';
import { Footer as layoutfooter } from './layout/shared/footer/footer';
import { Layout } from './layout/layout';
import { Productdash } from './dashboard/productdash/productdash';
import { Report } from './dashboard/report/report';
import { Header } from './dashboard/shared/header/header';
import { Footer } from './dashboard/shared/footer/footer';
import { Testomonial } from './dashboard/testomonial/testomonial';
import { Users } from './dashboard/users/users';
import { ProductList } from './layout/product-list/product-list';
import { Signup } from './layout/signup/signup';
import { Notfound } from './notfound/notfound';
import { Login } from './login/login';
import { CartComponent } from './layout/cart/cart';
import { AccountDash } from './layout/account/account-dash/account-dash';
import { CheckoutComponent } from './layout/checkout/checkout';
import { cartService } from './layout/cart/cart.service';
import { productDetailsResolver } from './core/resolvers/product-details-resolver';
import { subCategoryResolver } from './core/resolvers/sub-category-resolver';
import { roleGuard } from './core/guards/role.guard';
import { AuthGuard } from './core/guards/account-guard';
export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'header', component: HeaderComponent },
      { path: 'footer', component: layoutfooter },
      {
        path: 'sub-category',
        component: SubCategory,
        resolve: { subCategoryData: subCategoryResolver },
      },
      {
        path: 'sub-category/:id',
        component: SubCategory,
        resolve: { subCategoryData: subCategoryResolver },
      },
      {
        path: 'cart',
        component: CartComponent,
        resolve: { cartData: cartService },
      },
      {
        path: 'product/:slug',
        component: ProductDetails,
        resolve: { productData: productDetailsResolver },
      },
      {
        path: 'checkout',
        component: CheckoutComponent,
              },
      { path: 'order', component: Orderclient },
      { path: 'productlist', component: ProductList },
      { path: 'signup', component: Signup },
      { path: 'login', component: Login },
      {
        path: 'account',
        component: Account,
        canActivate:[AuthGuard],
        children: [
          { path: '', redirectTo: 'accountDash', pathMatch: 'full' },
          { path: 'accountDash', component: AccountDash },
          { path: 'settings', component: Accountsetting },
          { path: 'orders', component: Orderhistory },
          { path: 'address', component: Address },
          { path: 'support', component: Support },
        ],
      },
    ],
  },
  {
    path: 'dashbord',
    component: Dashboard,
    canActivate: [roleGuard],
    children: [
      { path: '', redirectTo: 'admin', pathMatch: 'full' },
      { path: 'ads', component: Ads },
      { path: 'order', component: Order },
      { path: 'productdsh', component: Productdash },
      { path: 'report', component: Report },
      { path: 'header', component: Header },
      { path: 'footer', component: Footer },
      { path: 'testmonial', component: Testomonial },
      { path: 'users', component: Users },
    ],
  },

  { path: '**', component: Notfound },
];

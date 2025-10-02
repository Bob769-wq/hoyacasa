import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Crumb } from './crumb/crumb';
import { ProductMain } from './product-page/product-main';
import { ProductInfo } from './product-info/product-info';
import { OtherProducts } from './other-products/other-products';
import { Footer } from './footer/footer';
import { ProductInfoPictures } from './product-info-pictures/product-info-pictures';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Crumb,
    ProductMain,
    ProductInfo,
    OtherProducts,
    Footer,
    ProductInfoPictures,
  ],
  template: `
    <app-header />
    <app-crumb />
    <div class="max-w-1400 mx-auto py-2.5 px-5">
      <app-product-main />
      <app-product-info />
      <app-product-info-pictures />
      <app-other-products />
    </div>
    <app-footer />
  `,
  styles: ``,
})
export class App {
  protected readonly title = signal('hoyacasa');
}

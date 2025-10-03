import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Crumb } from './crumb/crumb';
import { ProductMain } from './product-page/product-main';
import { ProductInfo } from './product-info/product-info';
import { OtherProducts } from './other-products/other-products';
import { Footer } from './footer/footer';
import { ProductInfoPictures } from './product-info-pictures/product-info-pictures';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Crumb,
    ProductMain,
    ProductInfo,
    OtherProducts,
    Footer,
    ProductInfoPictures,
    Contact,
  ],
  template: `
    <app-header />
    <app-crumb />
    <div class="max-w-1400 mx-auto py-2.5 px-5">
      <app-product-main />
      <app-product-info />
      <app-product-info-pictures />
      <app-other-products />
      <app-contact />
    </div>
    <app-footer />

    <div class="md:hidden" [class]="fixedButtonShow() ? 'fixed bottom-0 right-0 left-0' : 'hidden'">
      <button
        class="text-white w-full py-3 bg-golden hover:bg-white hover:text-golden hover:border hover:border-golden"
      >
        <span>加入購物車</span>
      </button>
    </div>
    <div
      class="media-screen-75rem:block hidden"
      [class]="fixedButtonShow() ? 'fixed top-40 right-20' : 'hidden'"
    >
      <button
        class="rounded text-white w-44 py-2 px-4 bg-golden flex gap-2 justify-center items-center hover:bg-white hover:text-golden hover:border hover:border-golden"
      >
        <span>
          <i class="fa-solid fa-circle-plus" style="color:currentColor;"></i>
        </span>
        <span>加入購物車</span>
      </button>
    </div>
    <div
      [class]="
        isScrolled()
          ? 'border bg-white fixed right-9 bottom-32 flex items-center justify-center w-9 h-9 text-really-light-gray cursor-pointer hover:text-golden hover:border-golden'
          : 'hidden'
      "
      (click)="scrollToTop()"
    >
      <i class="fa-solid fa-arrow-up fa-xl" style="color:currentColor;"></i>
    </div>
  `,
  styles: ``,
})
export class App {
  protected readonly title = signal('hoyacasa');
  fixedButtonShow = signal(false);
  isScrolled = signal(false);
  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 200);
    this.fixedButtonShow.set(window.scrollY > 800);
  }
  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}

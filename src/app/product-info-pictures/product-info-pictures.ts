import { Component } from '@angular/core';
interface imgList {
  id: number;
  img: string;
}
@Component({
  selector: 'app-product-info-pictures',
  imports: [],
  template: `
    <div class="mt-5 flex flex-col items-center">
      @for (item of imgItem; track item.id) {
        <img [src]="item.img" width="960" alt="info-pic" />
      }
    </div>
  `,
  styles: ``,
})
export class ProductInfoPictures {
  imgItem: imgList[] = [
    { id: 1, img: '/info-pic1.webp' },
    { id: 2, img: '/info-pic2.webp' },
    { id: 3, img: '/info-pic3.webp' },
    { id: 4, img: '/info-pic4.webp' },
    { id: 5, img: '/info-pic5.webp' },
    { id: 6, img: '/info-pic6.webp' },
    { id: 7, img: '/info-pic7.webp' },
    { id: 8, img: '/info-pic8.webp' },
    { id: 9, img: '/info-pic9.webp' },
    { id: 10, img: '/info-pic10.webp' },
    { id: 11, img: '/info-pic11.webp' },
    { id: 12, img: '/info-pic12.webp' },
    { id: 13, img: '/info-pic13.webp' },
    { id: 14, img: '/info-pic14.webp' },
    { id: 15, img: '/info-pic15.webp' },
    { id: 16, img: '/info-pic16.webp' },
    { id: 17, img: '/info-pic17.webp' },
    { id: 18, img: '/info-pic18.webp' },
    { id: 19, img: '/info-pic19.webp' },
    { id: 20, img: '/info-pic20.webp' },
    { id: 21, img: '/info-pic21.webp' },
    { id: 22, img: '/info-pic22.webp' },
    { id: 23, img: '/info-pic23.webp' },
  ];
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface BedImg {
  id: number;
  img: string;
}
interface Size {
  id: number;
  title: string;
  link: string;
}

@Component({
  selector: 'app-product-main',
  imports: [RouterLink],
  template: `
    <div class="media-screen-62rem:pt-7 max-w-1000 mx-auto mt-16 media-screen-62rem:mt-0">
      <div
        class="flex flex-col items-center justify-center media-screen-65.5rem:flex-row media-screen-65.5rem:items-start gap-10"
      >
        <div class="w-full media-screen-65.5rem:w-3/5 flex gap-5">
          <div class="flex flex-col gap-2.5 shrink-0">
            @for (item of bedPic; track item.id) {
              <div class="aspect-square w-20 h-20">
                <img [src]="item.img" alt="bed" />
              </div>
            }
          </div>
          <div class="flex-1 ">
            <div class="aspect-square">
              <img src="/product-bed1-main.webp" alt="bed1" class="w-full h-full" />
            </div>
          </div>
        </div>
        <div class="media-screen-65.5rem:w-2/5">
          <h1 class="text-3xl pb-5">
            【HOYACASA聯名系列】(單人/雙人/加大/特大) / 吸濕排汗天絲兩用被床包組 / 幸福點點
          </h1>
          <p class="pb-4 mb-6 border-b">
            寢具皆為預購商品，約10~20工作天到貨<br />
            表布天絲™+3M專利吸濕排汗面料<br />
            透氣排濕．舒適快乾．溫度調節<br />
            觸感絲滑柔順觸感，自然細膩光澤<br />
            兩用被套設計，一年四季365天適用<br />
            適合台灣潮濕悶熱氣候，打造優質睡眠<br />
          </p>
          <div class="flex gap-5">
            <span class="text-golden text-lg font-bold">NT$2,980</span>
            <span class="line-through text-lg text-really-light-gray">NT$5,980</span>
          </div>
          <div class="mt-5 flex text-really-light-gray">
            <span>規格：</span>
            <span>單人</span>
          </div>
          <div class="flex gap-2 mt-2.5">
            @for (item of bedSize; track item.id) {
              @if (item.id === 1) {
                <a
                  [routerLink]="item.link"
                  class="rounded border py-2 px-2.5 border-golden text-golden text-sm leading-3"
                >
                  {{ item.title }}
                </a>
              } @else {
                <a
                  [routerLink]="item.link"
                  class="rounded border py-2 px-2.5 border-really-light-gray text-sm leading-3 hover:text-golden hover:border-golden"
                >
                  {{ item.title }}
                </a>
              }
            }
          </div>
          <div class="flex flex-col mt-5">
            <span class="text-really-light-gray text-xs">數量</span>
            <form class="flex">
              <button class="px-3 py-1.5 border border-r-0">
                <i class="fa-solid fa-minus " style="color:currentColor;"></i>
              </button>
              <input type="text" value="1" class="w-full border text-center" />
              <button class="px-3 py-1.5 border border-l-0">
                <i class="fa-solid fa-plus " style="color: currentColor;"></i>
              </button>
            </form>
            <button
              class="mt-5 px-3 py-1.5 rounded text-center bg-golden text-white hover:border-golden hover:bg-white hover:border hover:text-golden"
            >
              加入購物車
            </button>
            <div
              class="mt-5 flex justify-center items-center gap-1 hover:text-golden cursor-pointer"
            >
              <i class="fa-regular fa-heart" style="color: currentColor;"></i>
              <span>加入追蹤清單</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductMain {
  bedPic: BedImg[] = [
    { id: 1, img: '/bed1.webp' },
    { id: 2, img: '/bed2.webp' },
    { id: 3, img: '/bed3.webp' },
    { id: 4, img: '/bed4.webp' },
  ];
  bedSize: Size[] = [
    { id: 1, title: '單人', link: '/bed' },
    { id: 2, title: '雙人', link: '/bed' },
    { id: 3, title: '加大', link: '/bed' },
    { id: 4, title: '特大', link: '/bed' },
  ];
}

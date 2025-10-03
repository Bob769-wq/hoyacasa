import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface ProductCard {
  id: number;
  title: string;
  link: string;
  img: string;
  img2: string;
  price: string;
  price2?: string;
  isNew?: boolean;
}
@Component({
  selector: 'app-other-products',
  imports: [RouterLink],
  template: `
    <div class="flex flex-col items-center gap-1 mt-32 mb-5">
      <h2 class="text-2xl">商品描述</h2>
      <div class="h-1 bg-golden w-8 text-center"></div>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-x-2.5 gap-y-4 px-5 pb-5">
      @for (item of card; track item.id) {
        <a [routerLink]="item.link" class="flex flex-col group pb-4 relative">
          <div class="aspect-square relative">
            <img [src]="item.img" class="w-full h-full" [alt]="item.title" />
            <div
              class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <img [src]="item.img2" class="w-full h-full " [alt]="item.title" />
              <div class="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
            <div class="absolute inset-x-4 group-hover:flex bottom-2 justify-center hidden">
              <button
                class="media-screen-62rem:block hidden bg-white w-full py-2.5 hover:bg-golden hover:text-white transition-colors duration-300"
              >
                加入購物車
              </button>
            </div>
            @if (item.isNew) {
              <div class="absolute top-0 left-0 text-white bg-card-tag text-xs p-1">新品上市!</div>
            }
          </div>
          <div class="pt-2.5 pb-12">
            <h3 class=" text-center line-clamp-2 text-sm">{{ item.title }}</h3>
            @if (item.price2) {
              <div class="mt-1 text-center flex flex-col">
                <span class="font-bold text-golden text-base">{{ item.price2 }}</span>
                <span class="line-through text-really-light-gray text-base">{{ item.price }}</span>
              </div>
            } @else {
              <div class="mt-1 text-center">
                <span class="font-bold text-black text-base">{{ item.price }}</span>
              </div>
            }
          </div>
          <div
            class="absolute bottom-0 bg-crumb-bg text-center border rounded w-full media-screen-62rem:hidden"
          >
            <button class="py-1">
              <i class="fa-solid fa-cart-shopping fa-sm" style="color: #FFD43B;"></i>
            </button>
          </div>
        </a>
      }
    </div>
  `,
  styles: ``,
})
export class OtherProducts {
  card: ProductCard[] = [
    {
      id: 1,
      title: '【HOYACASA聯名系列】60支抗菌天絲™兩用被床包組/咕咕疊疊樂(單人/雙人/加大/特大)',
      link: '/other',
      price: 'NT$13,980',
      price2: 'NT$4,580 ~ NT$5,580',
      img: '/other1-1.webp',
      img2: '/other1-2.webp',
    },
    {
      id: 2,
      title: '【HOYACASA聯名系列】遊戲時光針織雪絨被(150x200cm)',
      link: '/other',
      price: 'NT$5,980',
      price2: 'NT$1,980',
      img: '/other2-1.webp',
      img2: '/other2-2.webp',
    },
    {
      id: 3,
      title: '絨布卡片收藏冊',
      link: '/other',
      price: 'NT$350',
      img: '/other3-1.webp',
      img2: '/other3-2.webp',
      isNew: true,
    },
    {
      id: 4,
      title: 'Paidal x 黃阿瑪 櫻花滿版印刷電繡厚底懶人鞋不彎腰鞋-櫻花粉',
      link: '/other',
      price: 'NT$2,280',
      price2: 'NT$1,880',
      img: '/other4-1.webp',
      img2: '/other4-2.webp',
    },
    {
      id: 5,
      title: '【HOYACASA聯名系列】60支抗菌天絲™兩用被床包組/咕咕疊疊樂(單人/雙人/加大/特大)',
      link: '/other',
      price: 'NT$13,980',
      price2: 'NT$4,580 ~ NT$5,580',
      img: '/other1-1.webp',
      img2: '/other1-2.webp',
    },
    {
      id: 6,
      title: '【HOYACASA聯名系列】遊戲時光針織雪絨被(150x200cm)',
      link: '/other',
      price: 'NT$5,980',
      price2: 'NT$1,980',
      img: '/other2-1.webp',
      img2: '/other2-2.webp',
    },
    {
      id: 7,
      title: '絨布卡片收藏冊',
      link: '/other',
      price: 'NT$350',
      img: '/other3-1.webp',
      img2: '/other3-2.webp',
      isNew: true,
    },
    {
      id: 8,
      title: 'Paidal x 黃阿瑪 櫻花滿版印刷電繡厚底懶人鞋不彎腰鞋-櫻花粉',
      link: '/other',
      price: 'NT$2,280',
      price2: 'NT$1,880',
      img: '/other4-1.webp',
      img2: '/other4-2.webp',
    },
    {
      id: 9,
      title: '【HOYACASA聯名系列】60支抗菌天絲™兩用被床包組/咕咕疊疊樂(單人/雙人/加大/特大)',
      link: '/other',
      price: 'NT$13,980',
      price2: 'NT$4,580 ~ NT$5,580',
      img: '/other1-1.webp',
      img2: '/other1-2.webp',
    },
    {
      id: 10,
      title: '【HOYACASA聯名系列】遊戲時光針織雪絨被(150x200cm)',
      link: '/other',
      price: 'NT$5,980',
      price2: 'NT$1,980',
      img: '/other2-1.webp',
      img2: '/other2-2.webp',
    },
    {
      id: 11,
      title: '絨布卡片收藏冊',
      link: '/other',
      price: 'NT$350',
      img: '/other3-1.webp',
      img2: '/other3-2.webp',
      isNew: true,
    },
    {
      id: 12,
      title: 'Paidal x 黃阿瑪 櫻花滿版印刷電繡厚底懶人鞋不彎腰鞋-櫻花粉',
      link: '/other',
      price: 'NT$2,280',
      price2: 'NT$1,880',
      img: '/other4-1.webp',
      img2: '/other4-2.webp',
    },
    {
      id: 13,
      title: '【HOYACASA聯名系列】60支抗菌天絲™兩用被床包組/咕咕疊疊樂(單人/雙人/加大/特大)',
      link: '/other',
      price: 'NT$13,980',
      price2: 'NT$4,580 ~ NT$5,580',
      img: '/other1-1.webp',
      img2: '/other1-2.webp',
    },
    {
      id: 14,
      title: '【HOYACASA聯名系列】遊戲時光針織雪絨被(150x200cm)',
      link: '/other',
      price: 'NT$5,980',
      price2: 'NT$1,980',
      img: '/other2-1.webp',
      img2: '/other2-2.webp',
    },
    {
      id: 15,
      title: '絨布卡片收藏冊',
      link: '/other',
      price: 'NT$350',
      img: '/other3-1.webp',
      img2: '/other3-2.webp',
      isNew: true,
    },
    {
      id: 16,
      title: 'Paidal x 黃阿瑪 櫻花滿版印刷電繡厚底懶人鞋不彎腰鞋-櫻花粉',
      link: '/other',
      price: 'NT$2,280',
      price2: 'NT$1,880',
      img: '/other4-1.webp',
      img2: '/other4-2.webp',
    },
  ];
}

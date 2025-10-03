import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
interface NavList {
  id: number;
  title: string;
  link: string;
  children?: NavList[];
}
@Component({
  selector: 'app-header',
  imports: [RouterLink, MatMenuTrigger, MatMenu, MatMenuItem, ReactiveFormsModule],
  template: `
    <header class="fixed top-0 right-0 left-0 shadow-md bg-white z-50">
      <div class="max-w-1400 mx-auto media-screen-75rem:pt-2.5 px-5">
        <div class="flex flex-col gap-2.5">
          <div class="media-screen-75rem:flex justify-end hidden">
            <ul class="flex gap-6 items-center text-icon-list">
              <li class="hover:text-icon-hover cursor-pointer">
                <button class="flex gap-1 items-center" [matMenuTriggerFor]="menu">
                  <i class="fa-solid fa-globe fa-lg" style="color: currentColor;"></i>
                  <span>繁體中文</span>
                  <i class="fa-solid fa-chevron-down fa-xs" style="color:currentColor;"></i>
                </button>
                <mat-menu #menu="matMenu">
                  <button mat-menu-item>English</button>
                  <button mat-menu-item>繁體中文</button>
                </mat-menu>
              </li>
              <li class="hover:text-icon-hover cursor-pointer">
                <form
                  (submit)="submit()"
                  [formGroup]="form"
                  class="flex items-center"
                  (mouseenter)="isFormOpen.set(true)"
                  (mouseleave)="isFormOpen.set(false)"
                >
                  <input
                    class="border-b focus:outline-none transition-all duration-700 ease-in-out "
                    [class]="isFormOpen() ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0'"
                    type="text"
                    placeholder="找商品"
                    formControlName="searchControl"
                  />
                  <button>
                    <i class="fa-solid fa-magnifying-glass fa-lg" style="color: currentColor;"></i>
                  </button>
                </form>
              </li>
              <li class="hover:text-icon-hover cursor-pointer">
                <i class="fa-solid fa-comment fa-lg" style="color: currentColor;"></i>
              </li>
              <li class="hover:text-icon-hover">
                <a routerLink="/user"
                  ><i class="fa-solid fa-user fa-lg" style="color:currentColor;"></i
                ></a>
              </li>
              <li class="hover:text-icon-hover cursor-pointer">
                <i class="fa-solid fa-bag-shopping fa-lg" style="color:currentColor;"></i>
              </li>
            </ul>
          </div>
          <div class="flex media-screen-75rem:justify-start justify-between gap-5">
            <div class="media-screen-75rem:aspect-square ">
              <a routerLink="/" class="media-screen-62rem: ">
                <img
                  src="/header-logo.webp"
                  alt="header-logo"
                  class="max-h-16 max-w-72 media-screen-75rem:block hidden"
                />
                <img
                  src="/rwd-logo.webp"
                  alt="header-logo"
                  class="max-w-36 max-h-11 media-screen-75rem:hidden"
                />
              </a>
            </div>
            <ul class="flex gap-6 items-center text-icon-list media-screen-75rem:hidden">
              <li class="hover:text-icon-hover cursor-pointer">
                <button>
                  <i class="fa-solid fa-magnifying-glass fa-lg" style="color: currentColor;"></i>
                </button>
              </li>
              <li class="hover:text-icon-hover">
                <a routerLink="/user"
                  ><i class="fa-solid fa-user fa-lg" style="color:currentColor;"></i
                ></a>
              </li>
              <li class="hover:text-icon-hover cursor-pointer">
                <i class="fa-solid fa-bag-shopping fa-lg" style="color:currentColor;"></i>
              </li>
              <li>
                <i class="fa-solid fa-bars fa-lg" style="color: currentColor;"></i>
              </li>
            </ul>
            <div class="media-screen-75rem:block w-1000 hidden">
              <ul class="p-2.5 flex gap-x-5 flex-wrap text-base text-icon-list">
                @for (item of navItem; track item.id) {
                  @if (item.children) {
                    <li class="hover:text-nav-hover group relative">
                      <a [routerLink]="item.link" class="flex items-center gap-1 mb-5">
                        <span>{{ item.title }}</span>
                        <i class="fa-solid fa-chevron-down fa-xs" style="color: currentColor;"></i>
                      </a>
                      <div
                        class="absolute top-full bg-white z-[100] invisible group-hover:visible w-max"
                      >
                        @if (item.children.length > 7) {
                          <ul class="w-400 max-h-80 flex flex-col flex-wrap">
                            @for (child of item.children; track child.id) {
                              <li class="text-icon-list hover:text-golden py-3 px-4 cursor-pointer">
                                <a [routerLink]="child.link">{{ child.title }}</a>
                              </li>
                            }
                          </ul>
                        } @else {
                          <ul class="w-200 flex flex-col">
                            @for (child of item.children; track child.id) {
                              <li class="text-icon-list hover:text-golden py-3 px-4 cursor-pointer">
                                <a [routerLink]="child.link">{{ child.title }}</a>
                              </li>
                            }
                          </ul>
                        }
                      </div>
                    </li>
                  } @else {
                    <li class="hover:text-nav-hover">
                      <a [routerLink]="item.link" class="inline-block mb-5">{{ item.title }}</a>
                    </li>
                  }
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: ``,
})
export class Header {
  isScrolled = signal(false);
  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  fb = inject(NonNullableFormBuilder);
  form = this.fb.group({
    searchControl: this.fb.control('', {
      validators: [Validators.required],
    }),
  });
  submit() {
    if (this.form.invalid) {
      console.error('錯誤');
      return;
    }
    const data = this.form.getRawValue();
    data.searchControl = data.searchControl.trim();
    console.log(data);
  }
  isFormOpen = signal(false);

  navItem: NavList[] = [
    {
      id: 1,
      title: '首頁',
      link: '/',
    },
    {
      id: 2,
      title: '⭐會員資訊',
      link: '/',
      children: [
        {
          id: 1,
          title: '最新消息',
          link: '/sub',
        },
        {
          id: 2,
          title: '會員制度',
          link: '/sub',
        },
        {
          id: 3,
          title: '會員點數Q&A',
          link: '/sub',
        },
      ],
    },
    {
      id: 3,
      title: '所有商品',
      link: '/',
      children: [
        {
          id: 1,
          title: '新品上市',
          link: '/sub',
        },
        {
          id: 2,
          title: '阿瑪流浪記',
          link: '/sub',
        },
        {
          id: 3,
          title: '貓草球系列',
          link: '/sub',
        },
        {
          id: 4,
          title: '阿瑪寶寶系列',
          link: '/sub',
        },
        {
          id: 5,
          title: '後宮相遇故事',
          link: '/sub',
        },
        {
          id: 6,
          title: '灰胖專區',
          link: '/sub',
        },
        {
          id: 7,
          title: '招福祭',
          link: '/sub',
        },
        {
          id: 8,
          title: '動畫系列商品',
          link: '/sub',
        },
        {
          id: 9,
          title: '夢之船',
          link: '/sub',
        },
        {
          id: 10,
          title: '後宮快餐店',
          link: '/sub',
        },
        {
          id: 11,
          title: '不想運動運動會',
          link: '/sub',
        },
      ],
    },
    {
      id: 4,
      title: '居家生活',
      link: '/',
      children: [
        {
          id: 1,
          title: '生活小物',
          link: '/sub',
        },
        {
          id: 2,
          title: '包包配件',
          link: '/sub',
        },
        {
          id: 3,
          title: '服裝配飾',
          link: '/sub',
        },
        {
          id: 4,
          title: '家飾寢具',
          link: '/sub',
        },
        {
          id: 5,
          title: '衛浴收納',
          link: '/sub',
        },
        {
          id: 6,
          title: '廚房餐具',
          link: '/sub',
        },
      ],
    },
    {
      id: 5,
      title: '瑪瑪書店',
      link: '/',
      children: [
        {
          id: 1,
          title: '經典書籍',
          link: '/sub',
        },
        {
          id: 2,
          title: '文具百貨',
          link: '/sub',
        },
      ],
    },
    {
      id: 6,
      title: '玩具公仔',
      link: '/',
      children: [
        {
          id: 1,
          title: '經典公仔',
          link: '/sub',
        },
        {
          id: 2,
          title: '絨毛娃娃',
          link: '/sub',
        },
      ],
    },
    {
      id: 7,
      title: '手機平板周邊',
      link: '/',
      children: [
        {
          id: 1,
          title: 'iPhone手機殼',
          link: '/sub',
        },
        {
          id: 2,
          title: 'SAMSUNG手機殼',
          link: '/sub',
        },
        {
          id: 3,
          title: 'OPPO手機殼',
          link: '/sub',
        },
        {
          id: 4,
          title: 'iPad保護套',
          link: '/sub',
        },
        {
          id: 5,
          title: '手機配件',
          link: '/sub',
        },
        {
          id: 6,
          title: '充電配件',
          link: '/sub',
        },
      ],
    },
    {
      id: 8,
      title: '聯名品牌',
      link: '/',
      children: [
        {
          id: 1,
          title: 'PAIDAL女鞋',
          link: '/sub',
        },
        {
          id: 2,
          title: 'HC STORE包包',
          link: '/sub',
        },
        {
          id: 3,
          title: 'HOYACASA寢具',
          link: '/sub',
        },
        {
          id: 4,
          title: '御妍堂珪藻土',
          link: '/sub',
        },
        {
          id: 5,
          title: 'TOYSELECT拓伊生活',
          link: '/sub',
          children: [
            {
              id: 1,
              title: 'iPhone手機殼',
              link: '/grandson',
            },
            {
              id: 2,
              title: 'SAMSUNG手機殼',
              link: '/grandson',
            },
            {
              id: 3,
              title: 'OPPO手機殼',
              link: '/grandson',
            },
            {
              id: 4,
              title: 'Airpods保護套',
              link: '/grandson',
            },
            {
              id: 5,
              title: 'iPad保護套',
              link: '/grandson',
            },
          ],
        },
      ],
    },
    {
      id: 9,
      title: '胖才可愛',
      link: '/',
      children: [
        {
          id: 1,
          title: 'HC Store',
          link: '/sub',
        },
        {
          id: 2,
          title: '拓伊生活',
          link: '/sub',
        },
      ],
    },
  ];
}

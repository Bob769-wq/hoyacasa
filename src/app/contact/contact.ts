import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface ContactInfo {
  id: number;
  title: string;
  link?: string;
}
@Component({
  selector: 'app-contact',
  imports: [RouterLink],
  template: `
    <div class="border-t">
      <div class="py-7 max-w-1200 px-9 mx-auto">
        <div class="grid media-screen-62rem:grid-cols-2 gap-20">
          <div class="py-5">
            <h3 class="text-2xl">相關資訊</h3>
            @for (item of info; track item.id) {
              <a [routerLink]="item.link" class="block text-base hover:text-icon-hover">{{
                item.title
              }}</a>
            }
          </div>
          <div class="py-5">
            <h3 class="text-2xl">聯繫我們</h3>
            @for (item of contactUs; track item.id) {
              @if (item.link) {
                <a [routerLink]="item.link" class="block text-base hover:text-icon-hover">{{
                  item.title
                }}</a>
              } @else {
                <a class="block text-base">{{ item.title }}</a>
              }
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class Contact {
  info: ContactInfo[] = [
    { id: 1, title: '品牌故事', link: '/info' },
    { id: 2, title: '運送政策', link: '/info' },
    { id: 3, title: '退貨退款須知', link: '/info' },
    { id: 4, title: '隱私權政策', link: '/info' },
    { id: 5, title: '服務條款與細則', link: '/info' },
    { id: 6, title: '常見問題', link: '/info' },
    { id: 7, title: '反詐騙公告', link: '/info' },
  ];
  contactUs: ContactInfo[] = [
    { id: 1, title: '服務時間：週一至週五 10:00-18:30' },
    { id: 2, title: '瑪瑪商行_LINE官方帳號', link: '/info' },
    { id: 3, title: '客服信箱 ：fumeanstore@gmail.com' },
    { id: 4, title: '授權合作信箱 ：fumeanstudio@gmail.com' },
    { id: 5, title: '【批發合作】', link: '/info' },
  ];
}

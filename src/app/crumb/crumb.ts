import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { last } from 'rxjs';
interface CrumbList {
  id: number;
  title: string;
  link: string;
}
@Component({
  selector: 'app-crumb',
  imports: [RouterLink],
  template: `
    <div
      class="bg-crumb-bg media-screen-75rem:mt-header-height mt-16 media-screen-62rem:block hidden"
    >
      <div class="max-w-1400 mx-auto py-2.5 px-5 text-sm flex gap-1 items-center">
        @for (item of crumbItem; track item.id; let last = $last) {
          <a [routerLink]="item.link" class="text-crumb-text hover:text-crumb-hover">{{
            item.title
          }}</a>

          @if (!last) {
            <span class="text-crumb-text">/</span>
          }
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class Crumb {
  crumbItem: CrumbList[] = [
    { id: 1, title: '全部商品', link: '/' },
    { id: 2, title: '所有商品', link: '/' },
  ];
  protected readonly last = last;
}

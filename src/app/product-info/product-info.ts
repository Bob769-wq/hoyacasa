import { Component } from '@angular/core';
interface InfoList {
  id: number;
  title: string;
  link?: string;
  children?: InfoList[];
}

@Component({
  selector: 'app-product-info',
  imports: [],
  template: `
    <div class="mt-20 border-b">
      <div class="grid grid-cols-3">
        @for (item of infoItem; track item.id) {
          @if (item.title === '商品描述') {
            <a class=" text-lg text-center relative cursor-pointer">
              <span class="inline-block pb-2 border-b-4 border-golden">{{ item.title }}</span>
            </a>
          } @else {
            <a class="text-lg text-center relative cursor-pointer">
              <span class="inline-block pb-2 text-really-light-gray"> {{ item.title }}</span>
            </a>
          }
        }
      </div>
    </div>
    <div class="flex flex-col items-center gap-1 my-9">
      <h2 class="text-2xl">商品描述</h2>
      <div class="h-1 bg-golden w-8 text-center"></div>
    </div>
    <div class="mb-10">
      <p>◆HOYACASA聯名寢具商品，不可合併購買其他商品或將補運費方可出貨</p>
      <p>◆圖中的道具配件並不包含在此商品中</p>
      <p>◆商品可能因拍攝產生色差，圖片僅供參考，商品依實際供貨樣式為準</p>
      <p>◆寢具皆為預購商品，約10~20工作天到貨，同意再下單</p>
    </div>
    <div class="flex flex-col gap-5">
      <h3 class="font-bold text-base">《黃阿瑪的後宮生活X HOYACASA聯名系列》</h3>
      @for (item of note; track item.id) {
        <div>
          <h4>{{ item.title }}</h4>
          @for (child of item.children; track child.id) {
            <p>{{ child.title }}</p>
          }
        </div>
      }
    </div>
    <div class="mt-5 flex flex-col gap-10">
      <div class="flex flex-col gap-5">
        <h4>▼送達地區</h4>
        <p>台灣</p>
      </div>
      <div class="flex flex-col gap-5">
        <h4>▼訂購須知</h4>
        <p>
          －【黃阿瑪的後宮生活】HOYACASA聯名寢具商品之訂單，不可合併購買其他商品，或將補運費方可出貨。
        </p>
      </div>
    </div>
    <div class="mt-5">
      @for (item of needToKnow; track item.id) {
        <p class="leading-5">{{ item.title }}</p>
      }
    </div>
  `,
  styles: ``,
})
export class ProductInfo {
  infoItem: InfoList[] = [
    { id: 1, title: '商品描述', link: '/info' },
    { id: 2, title: '送貨及付款方式', link: '/info' },
    { id: 3, title: '顧客評價', link: '/info' },
  ];
  note: InfoList[] = [
    {
      id: 1,
      title: '【寢具花板】',
      children: [
        { id: 1, title: '床包B版' },
        { id: 2, title: '被套AB版' },
        { id: 3, title: '枕套AB版' },
      ],
    },
    {
      id: 2,
      title: '【備註】',
      children: [{ id: 1, title: '顏色網頁圖片因拍攝關係，與實品略有差異，實際顏色以出貨為主。' }],
    },
    {
      id: 3,
      title: '【注意事項】',
      children: [
        {
          id: 1,
          title: '1 請勿以粗糙之物品如竹蓆或身體皮膚粗糙部位磨擦布面，以免造成布面起毛球之狀況。',
        },
        {
          id: 2,
          title:
            '2 枕頭套因布寬裁切位置不同，方向性與圖樣會與圖片上略有差異，但都會配對出貨，商品依實際收到為準。',
        },
      ],
    },
    {
      id: 4,
      title: '【清潔保養方式】',
      children: [
        {
          id: 1,
          title:
            '可水洗（第一次請清水洗）／不可烘乾／不可漂白／洗劑勿直接接觸布料／勿使用強力漂白清潔劑／勿使用任何類型柔軟劑／浸泡時間請勿超過10分鐘／請翻面放入大型洗衣袋後再以弱機單獨清洗。',
        },
      ],
    },
  ];
  needToKnow: InfoList[] = [
    { id: 1, title: '－商品受限於超商取貨體積限制，請選擇「宅配」出貨。' },
    { id: 2, title: '－預購品則須等待10-20個工作天（不含假日）。' },
    { id: 3, title: ' - 因為預購商品，紙本發票將於商品寄出後的七天後(不含假日)幫您寄出，謝謝。' },
    {
      id: 4,
      title:
        '－因個人顯示器、行動裝置所呈現的顏色不盡相同，多少都會有些色差，下單表示您理解與接受。',
    },
    {
      id: 5,
      title:
        ' - 枕頭套因布寬裁切位置不同，方向性與圖樣會與圖片上略有差異，但都會配對出貨，商品依實際收到為準。',
    },
    {
      id: 6,
      title: '－寢具屬親膚性個人衛生產品，為保障所有買家權益，一經使用或洗滌即無法辦理退換貨。',
    },
    {
      id: 7,
      title: '－收到商品後請仔細檢查規格及是否有瑕疵，如有瑕疵，請於7日內提供照片，以利換貨作業。',
    },
  ];
}

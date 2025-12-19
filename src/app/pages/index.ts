import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-index',
  imports: [],
  template: `
    <p>index works!</p>
    <input type="text" />
    <div>
      @for(item of items(); track item) {
      <div>{{ item }}</div>
      }
    </div>
  `,
  styles: ``,
})
export class Index {
  readonly items = signal<number[]>([]);

  constructor() {
    const items: number[] = [];
    for (let i = 0; i < 1000; i++) {
      items.push(i);
    }

    this.items.set(items);
  }
}

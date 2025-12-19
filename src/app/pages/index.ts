import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-index',
  imports: [],
  template: `
    <p>index works!</p>
    <input type="text" />
    <div #scrollContainer style="max-height: 80dvh; overflow: auto;">
      @for(item of items(); track item) {
      <div>{{ item }}</div>
      }
    </div>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Index {
  readonly items = signal<number[]>([]);
  readonly scrollContainer = viewChild.required<ElementRef<HTMLElement>>('scrollContainer');

  constructor() {
    const items: number[] = [];
    for (let i = 0; i < 1000; i++) {
      items.push(i);
    }

    this.items.set(items);

    let scrollPos = 0;
    const router = inject(Router);
    const url = router.url;

    router.events
      .pipe(
        filter((event) => event instanceof NavigationStart),
        filter((event) => event.url !== url)
      )
      .subscribe(() => {
        scrollPos = this.scrollContainer().nativeElement.scrollTop;
      });

    router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        filter((event) => event.url === url)
      )
      .subscribe(() => {
        this.scrollContainer().nativeElement.scrollTo({ top: scrollPos });
      });
  }
}

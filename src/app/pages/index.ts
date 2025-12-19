import {
  assertInInjectionContext,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Signal,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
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

    restoreScrollPosition(this.scrollContainer);
  }
}

function restoreScrollPosition(elementRef: Signal<ElementRef<HTMLElement>>) {
  assertInInjectionContext(restoreScrollPosition);

  let scrollPos = 0;
  const router = inject(Router);
  const url = router.url;

  router.events
    .pipe(
      filter((event) => event instanceof NavigationStart),
      filter((event) => event.url !== url)
    )
    .subscribe(() => {
      scrollPos = elementRef().nativeElement.scrollTop;
    });

  router.events
    .pipe(
      filter((event) => event instanceof NavigationEnd),
      filter((event) => event.url === url)
    )
    .subscribe(() => {
      elementRef().nativeElement.scrollTo({ top: scrollPos });
    });
}

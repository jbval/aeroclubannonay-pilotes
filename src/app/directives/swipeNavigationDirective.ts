import { Directive, HostListener, output } from '@angular/core';

@Directive({
  selector: '[appSwipeNav]',
})
export class SwipeNavigationDirective {
  swipeLeft = output<void>();
  swipeRight = output<void>();

  private touchStartX = 0;
  private touchStartY = 0;
  private ignoreSwipe = false;

  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    // Ignore le swipe si l'utilisateur fait défiler un tableau horizontal
    const target = event.target as HTMLElement;
    this.ignoreSwipe = !!target.closest('.table-wrapper');

    this.touchStartX = event.changedTouches[0].screenX;
    this.touchStartY = event.changedTouches[0].screenY;
  }

  @HostListener('touchend', ['$event'])
  onTouchEnd(event: TouchEvent) {
    if (this.ignoreSwipe) return;

    const deltaX = event.changedTouches[0].screenX - this.touchStartX;
    const deltaY = event.changedTouches[0].screenY - this.touchStartY;

    // Déclenche uniquement si le mouvement est majoritairement horizontal (> 60px)
    if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX < 0) {
        this.swipeLeft.emit(); // Glissement vers la gauche -> Page suivante
      } else {
        this.swipeRight.emit(); // Glissement vers la droite -> Page précédente
      }
    }
  }
}

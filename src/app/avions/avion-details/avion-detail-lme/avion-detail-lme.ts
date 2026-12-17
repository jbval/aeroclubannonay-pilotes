import { Component, inject } from '@angular/core';
import { AvionsStore } from '../../../state/avions.state';
import { SwipeNavigationDirective } from '../../../directives/swipeNavigationDirective';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-avion-detail-lme',
  imports: [SwipeNavigationDirective, RouterLink],
  templateUrl: './avion-detail-lme.html',
  styleUrl: './avion-detail-lme.css',
})
export class AvionDetailLme {
  avionStore = inject(AvionsStore);
  router = inject(Router);
  avion = this.avionStore.selectedAvion;
  goToCheckList() {
    this.router.navigate(['/avions','avion-details','checklists']);
  }
  goToVitesse() {
    this.router.navigate(['/avions','avion-details','vitesses']);
  }
}

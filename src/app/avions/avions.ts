import { Component, inject } from '@angular/core';
import { Avion } from '../models/avion';

import { AvionsStore } from '../state/avions.state';
import { Router, RouterLink } from '@angular/router';
import { IconComponent } from '../app-icon/app-icon';

@Component({
  selector: 'app-avions',
  imports: [RouterLink, IconComponent],
  templateUrl: './avions.html',
  styleUrl: './avions.css',
})
export class Avions {
  store = inject(AvionsStore);
  router = inject(Router);

  avions = this.store.avionsFilled;
  avionsIsLoading = this.store.avionsIsLoading;
  avionsError = this.store.avionsError;

  selectAvion(avion: Avion) {
    this.router.navigate(['/avions', 'avion-details', avion.nom]);
  }
}

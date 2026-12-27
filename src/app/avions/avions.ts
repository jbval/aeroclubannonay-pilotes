import { HttpClient, httpResource } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Avion, Avions as AvionsModel } from '../models/avion';

import { AvionsStore } from '../state/avions.state';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-avions',
  imports: [RouterLink],
  templateUrl: './avions.html',
  styleUrl: './avions.css',
})
export class Avions {
  store = inject(AvionsStore);
  router = inject(Router);

  avions = this.store.avionsFilled;
  avionsIsLoading = this.store.avionsIsLoading;
  avionsError = this.store.avionsError;
  // avions = httpResource<AvionsModel>(
  //   () => ({
  //     url: '/avions.json'
  //   }),
  //   {
  //     defaultValue: [] as AvionsModel,
  //   },
  // );
  selectAvion(avion: Avion) {
    //this.store.selectAvion(avion);
    this.router.navigate(['/avions','avion-details',avion.nom]);
  }
}

import { Component, computed, inject } from '@angular/core';
import { AvionsStore } from '../../../state/avions.state';
import { KeyValuePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-avion-detail-vitesses',
  imports: [RouterLink],
  templateUrl: './avion-detail-vitesses.html',
  styleUrl: './avion-detail-vitesses.css',
})
export class AvionDetailVitesses {
  avionStore = inject(AvionsStore);
  avion = this.avionStore.selectedAvion;


}

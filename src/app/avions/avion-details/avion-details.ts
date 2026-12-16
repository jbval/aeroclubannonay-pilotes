import { Component, inject } from '@angular/core';
import { AvionsStore } from '../../state/avions.state';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-avion-details',
  imports: [RouterLink],
  templateUrl: './avion-details.html',
  styleUrl: './avion-details.css',
})
export class AvionDetails {
  avionStore = inject(AvionsStore);

  currentAvion=this.avionStore.selectedAvion
}

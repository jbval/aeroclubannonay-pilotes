import { Component, inject } from '@angular/core';
import { AvionsStore } from '../../../state/avions.state';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-avion-detail-checklists',
  imports: [RouterLink],
  templateUrl: './avion-detail-checklists.html',
  styleUrl: './avion-detail-checklists.css',
})
export class AvionDetailChecklists {
    avionStore = inject(AvionsStore);
  avion = this.avionStore.selectedAvion;
}

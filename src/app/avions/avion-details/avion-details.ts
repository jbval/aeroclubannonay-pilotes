import { Component, inject } from '@angular/core';
import { AvionsStore } from '../../state/avions.state';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { IconComponent } from '../../app-icon/app-icon';

@Component({
  selector: 'app-avion-details',
  imports: [RouterLink, RouterOutlet, RouterLinkActive, IconComponent],
  templateUrl: './avion-details.html',
  styleUrl: './avion-details.css',
})
export class AvionDetails {
  avionStore = inject(AvionsStore);

  currentAvion=this.avionStore.selectedAvion
}

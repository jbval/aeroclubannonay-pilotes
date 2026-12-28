import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { PwaInstallService } from './services/pwa-install.service';
import { APP_VERSION } from '../environments/version';


@Component({
    selector: 'app-root',
    imports: [RouterOutlet, RouterLinkWithHref],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'aeroclubannonay-pilotes';
  pwa = inject(PwaInstallService);
  appVersion = APP_VERSION;
  dismissed = signal(false); // Permet à l'utilisateur de fermer la bannière
}

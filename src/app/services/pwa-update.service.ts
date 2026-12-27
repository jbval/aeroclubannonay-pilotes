import { Injectable, inject, ApplicationRef, signal } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter, first, switchMap, interval, concat } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PwaUpdateService {
  private swUpdate = inject(SwUpdate);
  private appRef = inject(ApplicationRef);

  // Optionnel : permet d'afficher un bandeau "Mise à jour..." avant le rechargement
  updateAvailable = signal(false);

  constructor() {
    if (!this.swUpdate.isEnabled) return;

    // 1. Écoute l'arrivée d'une nouvelle version prête à être activée
    this.swUpdate.versionUpdates
      .pipe(
        filter((evt): evt is VersionReadyEvent => evt.type === 'VERSION_READY'),
      )
      .subscribe(() => {
        this.updateAvailable.set(true);
        this.activateAndReload();
      });

    // 2. Vérifie les mises à jour une fois l'app stabilisée, puis toutes les 6 heures
    const appIsStable$ = this.appRef.isStable.pipe(
      first((isStable) => isStable),
    );
    const everySixHours$ = interval(6 * 60 * 60 * 1000);

    concat(appIsStable$, everySixHours$)
      .pipe(switchMap(() => this.swUpdate.checkForUpdate()))
      .subscribe();

    // 3. Vérifie aussi dès que l'utilisateur rouvre l'application sur son téléphone
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.swUpdate.checkForUpdate();
      }
    });
  }

  private async activateAndReload() {
    if ('serviceWorker' in navigator) {
      // On recharge UNIQUEMENT quand le nouveau SW a pris le contrôle effectif de la page
      navigator.serviceWorker.addEventListener(
        'controllerchange',
        () => {
          window.location.reload();
        },
        { once: true },
      );
    }

    await this.swUpdate.activateUpdate();
  }
}

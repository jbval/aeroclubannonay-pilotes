import {
  Injectable,
  inject,
  ApplicationRef,
  signal,
  DestroyRef,
} from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  filter,
  first,
  switchMap,
  interval,
  concat,
  fromEvent,
  merge,
  tap,
} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PwaUpdateService {
  private readonly swUpdate = inject(SwUpdate);
  private readonly appRef = inject(ApplicationRef);
  private readonly destroyRef = inject(DestroyRef);

  updateAvailable = signal(false);
  private readonly isReloading = signal(false);

  constructor() {
    if (!this.swUpdate.isEnabled) {
      return;
    }

    // 1. Gestion des mises à jour prêtes
    this.swUpdate.versionUpdates
      .pipe(
        filter((evt): evt is VersionReadyEvent => evt.type === 'VERSION_READY'),
        tap(() => {
          this.updateAvailable.set(true);
          this.activateAndReload();
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();

    // 2. Sécurité : récupération en cas d'état corrompu du Service Worker
    this.swUpdate.unrecoverable
      .pipe(
        tap(() => {
          this.forceReload();
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();

    // 3. Déclencheurs intelligents de vérification
    const appIsStable$ = this.appRef.isStable.pipe(
      first((isStable) => isStable),
    );
    const everySixHours$ = interval(6 * 60 * 60 * 1000);

    // Vérifie au retour sur l'onglet/app mobile OU au retour de la connexion internet
    const onAppFocus$ = fromEvent(document, 'visibilitychange').pipe(
      filter(() => document.visibilityState === 'visible'),
    );
    const onNetworkOnline$ = fromEvent(window, 'online');

    merge(concat(appIsStable$, everySixHours$), onAppFocus$, onNetworkOnline$)
      .pipe(
        // Évite le crash silencieux si checkForUpdate() échoue (ex: mode avion)
        switchMap(() => this.swUpdate.checkForUpdate().catch(() => false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  private async activateAndReload() {
    if (this.isReloading()) {
      return;
    }
    this.isReloading.set(true);

    if ('serviceWorker' in navigator) {
      // Attend que le nouveau SW contrôle réellement la page avant de recharger
      navigator.serviceWorker.addEventListener(
        'controllerchange',
        () => {
          this.forceReload();
        },
        { once: true },
      );
    }

    try {
      await this.swUpdate.activateUpdate();
      // Sécurité (fallback) : si controllerchange ne se déclenche pas sous 1.5s, on recharge quand même
      setTimeout(() => this.forceReload(), 1500);
    } catch {
      this.forceReload();
    }
  }

  private forceReload() {
    window.location.reload();
  }
}

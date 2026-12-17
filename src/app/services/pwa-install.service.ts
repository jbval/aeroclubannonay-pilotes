import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PwaInstallService {
  // Stocke l'événement d'installation natif (Android / Chrome / Edge)
  private deferredPrompt = signal<any>(null);

  // Détecte si l'app est déjà installée en mode standalone
  isInstalled = signal(
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true
  );

  // Détecte iOS (iPhone / iPad)
  isIos = signal(/iphone|ipad|ipod/i.test(window.navigator.userAgent));

  // Indique si on peut afficher le bouton d'installation Android/Chrome
  canInstall = computed(() => !!this.deferredPrompt() && !this.isInstalled());

  // Indique si on doit afficher l'aide manuelle iOS
  showIosBanner = computed(() => this.isIos() && !this.isInstalled());

  constructor() {
    window.addEventListener('beforeinstallprompt', (event: Event) => {
      // Empêche la mini-infobulle par défaut du navigateur
      event.preventDefault();
      // Sauvegarde l'événement pour le déclencher au clic sur notre bouton
      this.deferredPrompt.set(event);
    });

    window.addEventListener('appinstalled', () => {
      this.deferredPrompt.set(null);
      this.isInstalled.set(true);
    });
  }

  async installApp() {
    const promptEvent = this.deferredPrompt();
    if (!promptEvent) return;

    // Affiche la fenêtre native d'installation du téléphone
    promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;

    if (outcome === 'accepted') {
      this.deferredPrompt.set(null);
    }
  }
}

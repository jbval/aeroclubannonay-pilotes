import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class ChunkErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    const message = error instanceof Error ? error.message : String(error);

    // Détecte une tentative de chargement d'un ancien fichier JS supprimé lors d'un déploiement
    const isChunkLoadFailed =
      /Loading chunk [\d\w-]+ failed/i.test(message) ||
      /Failed to fetch dynamically imported module/i.test(message) ||
      /Importing a module script failed/i.test(message);

    if (isChunkLoadFailed) {
      // Évite une boucle infinie si le réseau est totalement coupé
      const lastReload = sessionStorage.getItem('chunk_reload_ts');
      const now = Date.now();
      if (!lastReload || now - Number(lastReload) > 10000) {
        sessionStorage.setItem('chunk_reload_ts', String(now));
        window.location.reload();
        return;
      }
    }

    console.error(error);
  }
}

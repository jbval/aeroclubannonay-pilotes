import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home').then((c) => c.Home),
  },
  {
    path: 'installations',
    loadComponent: () =>
      import('./installations/installations').then((c) => c.Installations),
  },
  {
    path: 'avions',

    children: [
      {
        path: '',
        loadComponent: () => import('./avions/avions').then((c) => c.Avions),
      },
      {
        path: 'avion-details/:avionId',
        loadComponent: () =>
          import('./avions/avion-details/avion-details').then(
            (c) => c.AvionDetails,
          ),
        children: [
          {
            path: '',
            pathMatch:'full',
            redirectTo: 'vitesses',
          },
          {
            path: 'vitesses',
            loadComponent: () =>
              import('./avions/avion-details/avion-detail-vitesses/avion-detail-vitesses').then(
                (c) => c.AvionDetailVitesses,
              ),
          },
          {
            path: 'lme',
            loadComponent: () =>
              import('./avions/avion-details/avion-detail-lme/avion-detail-lme').then(
                (c) => c.AvionDetailLme,
              ),
          },
          {
            path: 'checklists',
            loadComponent: () =>
              import('./avions/avion-details/avion-detail-checklists/avion-detail-checklists').then(
                (c) => c.AvionDetailChecklists,
              ),
          },
        ],
      },
    ],
  },
];

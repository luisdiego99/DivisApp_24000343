import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'converter',
    pathMatch: 'full',
  },
  {
    path: 'converter',
    loadComponent: () =>
      import('./pages/converter/converter.page').then((m) => m.ConverterPage),
  },
];

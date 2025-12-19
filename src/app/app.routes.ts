import { Routes } from '@angular/router';
import { Index } from './pages';
import { About } from './pages/about';

export const routes: Routes = [
  { path: '', component: Index, data: { reuse: true } },
  { path: 'about', component: About, data: { reuse: true } },
];

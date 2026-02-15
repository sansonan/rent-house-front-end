import { Routes } from '@angular/router';
import { PropertiesGridComponent } from './components/properties-grid/properties-grid.component';

export const routes: Routes = [
  {
    path: 'properties',
    component: PropertiesGridComponent,
  },
  {
    path: '',
    redirectTo: 'properties',
    pathMatch: 'full',
  },
];

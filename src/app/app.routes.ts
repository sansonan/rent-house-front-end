import { Routes } from '@angular/router';
import { SectionComponent } from './components/section/section.component';
import { PropertyDetailsComponent } from './components/property-details/property-details.component';

export const routes: Routes = [
  {
    path: 'properties',
    component: SectionComponent,
    pathMatch: 'full',
  },

  {
    path: 'properties/:id',
    component: PropertyDetailsComponent,
  },
];

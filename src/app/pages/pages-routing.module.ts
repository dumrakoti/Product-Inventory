import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { Inventory } from './inventory/inventory';
import { NotFound } from './not-found/not-found';
import { Dashboard } from './dashboard/dashboard';

const routes: Routes = [
  { path: '', redirectTo: 'inventory', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'inventory', component: Inventory },
  { path: '**', component: NotFound },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }

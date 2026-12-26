import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { ComingSoonComponent } from './layout/components/coming-soon/coming-soon.component';
import { MENU } from './layout/components/menu';
import { VerticalLayoutDashboardComponent } from './layout/components/vertical-layout-dashboard/vertical-layout-dashboard.component';

const pages: Routes = MENU.flatMap(group => group.children).map(item => ({
  path: item.path,
  component: ComingSoonComponent,
  data: { title: item.title }
}));

const routes: Routes = [
  {
    path: 'login',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    component: VerticalLayoutDashboardComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        data: { title: 'Dashboard' },
        loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      ...pages
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

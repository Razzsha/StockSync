import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { ComingSoonComponent } from './components/coming-soon/coming-soon.component';
import { FooterComponent } from './components/footer/footer.component';
import { VerticalLayoutDashboardComponent } from './components/vertical-layout-dashboard/vertical-layout-dashboard.component';

@NgModule({
  imports: [SharedModule, RouterModule],
  declarations: [VerticalLayoutDashboardComponent, FooterComponent, ComingSoonComponent],
  exports: [VerticalLayoutDashboardComponent]
})
export class LayoutModule {}

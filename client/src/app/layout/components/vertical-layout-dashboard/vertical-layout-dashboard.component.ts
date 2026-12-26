import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AlertifyService } from '../../../shared/services/alertify.service';
import { MENU } from '../menu';

@Component({
  selector: 'app-vertical-layout-dashboard',
  templateUrl: './vertical-layout-dashboard.component.html',
  styleUrls: ['./vertical-layout-dashboard.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class VerticalLayoutDashboardComponent {
  isCollapsed = false;
  menu = MENU;

  constructor(
    public auth: AuthService,
    private route: ActivatedRoute,
    private alert: AlertifyService
  ) {}

  // title of the current page, used in the breadcrumb
  get pageTitle(): string {
    return this.route.snapshot.firstChild?.data['title'] ?? 'Dashboard';
  }

  logout(): void {
    this.auth.logout();
    this.alert.showSuccess('Logged out successfully');
  }
}

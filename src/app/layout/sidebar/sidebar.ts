import { Component, inject } from '@angular/core';
import { SidebarItem } from './sidebar-item/sidebar-item';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-sidebar',
  imports: [SidebarItem],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  private authService = inject(AuthService);

  homeIcon: string = 'icons/home.svg';
  gastosIcon: string = 'icons/bill.svg';
  ingresosIcon: string = 'icons/income.svg';

  onLogout() {
    this.authService.logout();
  }
}

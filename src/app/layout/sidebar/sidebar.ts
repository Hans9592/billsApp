import { Component } from '@angular/core';
import { SidebarItem } from './sidebar-item/sidebar-item';

@Component({
  selector: 'app-sidebar',
  imports: [SidebarItem],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  homeIcon: string = 'icons/home.svg';
  gastosIcon: string = 'icons/bill.svg';
  ingresosIcon: string = 'icons/income.svg';
}

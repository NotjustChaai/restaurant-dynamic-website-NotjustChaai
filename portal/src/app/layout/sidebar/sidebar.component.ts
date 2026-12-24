import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  active?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  @Input() isCollapsed = false;
  @Input() isMobileOpen = false;
  @Output() closeMobileSidebar = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    { icon: 'fas fa-th-large', label: 'Dashboard', route: '/dashboard' },
    { icon: 'fas fa-image', label: 'Banner', route: '/banner' },
    { icon: 'fas fa-star', label: 'Features', route: '/features' },
    { icon: 'fas fa-folder', label: 'Category', route: '/category' },
    { icon: 'fas fa-utensils', label: 'Menu', route: '/menu' },
    { icon: 'fas fa-comment-dots', label: 'Testimonials', route: '/testimonials' },
    { icon: 'fas fa-info-circle', label: 'About Us', route: '/about-us' },
    { icon: 'fas fa-images', label: 'Gallery', route: '/gallery' },
    { icon: 'fas fa-cog', label: 'Settings', route: '/settings' },
  ];

  onCloseMobile(): void {
    this.closeMobileSidebar.emit();
  }
}

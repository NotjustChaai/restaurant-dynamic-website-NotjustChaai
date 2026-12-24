import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  @Input() pageTitle = 'Dashboard';
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() toggleMobileSidebar = new EventEmitter<void>();

  searchQuery = '';
  notificationCount = 3;
  showUserDropdown = false;

  user = {
    name: 'User',
    role: 'Admin',
    avatar: 'assets/images/user-avatar.png',
  };

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    const userData = this.authService.getUserData();
    if (userData) {
      this.user = {
        name: userData.full_name || userData.username || 'User',
        role: userData.role || 'Admin',
        avatar: 'assets/images/user-avatar.png',
      };
    }
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  onToggleMobileSidebar(): void {
    this.toggleMobileSidebar.emit();
  }

  onSearch(): void {
    console.log('Search:', this.searchQuery);
  }

  toggleUserDropdown(): void {
    this.showUserDropdown = !this.showUserDropdown;
  }

  closeDropdown(): void {
    this.showUserDropdown = false;
  }

  onLogout(): void {
    this.closeDropdown();
    this.authService.logout();
  }
}

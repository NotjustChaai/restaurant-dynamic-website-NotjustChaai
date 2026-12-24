import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  providers: [ApiService],
})
export class DashboardComponent implements OnInit {
  enquiries: any = [];

  // Loading state
  isLoading: any = false;

  // Pagination
  currentPage: any = 1;
  itemsPerPage: any = 15;
  totalItems: any = 0;
  totalPages: any = 1;

  // Filter
  selectedFilter: any = '';

  // Search
  searchQuery: any = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    this.loadEnquiries();
  }

  loadEnquiries() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.apiService
      .getEnquiries(this.currentPage, this.selectedFilter, this.searchQuery)
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.enquiries = [...response.data];
            this.totalItems = response.pagination.total_data;
            this.totalPages = response.pagination.total_pages;
            this.currentPage = response.pagination.current_page;
          }
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          this.isLoading = false;
          this.cdr.detectChanges();
        },
      });
  }

  setFilter(filter: any) {
    if (this.selectedFilter === filter) {
      this.selectedFilter = '';
    } else {
      this.selectedFilter = filter;
    }
    this.currentPage = 1;
    this.cdr.detectChanges();
    this.loadEnquiries();
  }

  onSearch() {
    this.currentPage = 1;
    this.cdr.detectChanges();
    this.loadEnquiries();
  }

  get visiblePages(): any {
    const pages: any = [];
    const maxVisible = 3;

    let start = Math.max(1, this.currentPage - 1);
    let end = Math.min(this.totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  goToPage(page: any) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.cdr.detectChanges();
      this.loadEnquiries();
    }
  }

  previousPage() {
    this.goToPage(this.currentPage - 1);
  }

  nextPage() {
    this.goToPage(this.currentPage + 1);
  }

  get showingFrom(): any {
    return this.totalItems > 0 ? (this.currentPage - 1) * this.itemsPerPage + 1 : 0;
  }

  get showingTo(): any {
    return Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }
}

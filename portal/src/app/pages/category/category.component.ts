import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css'],
  providers: [ApiService],
})
export class CategoryComponent implements OnInit {
  categories: any[] = [];

  // Loading states
  isLoading = false;
  isSaving = false;

  // Pagination
  currentPage = 1;
  totalPages = 1;
  totalItems = 0;
  itemsPerPage = 15;

  // Search
  searchQuery = '';

  // Modal state
  showModal = false;
  isEditMode = false;
  editingItem: any = null;

  // Form data
  formData = {
    title: '',
    slug: '',
    description: '',
    displayOrder: 1,
    isActive: 1,
    imageFile: null as File | null,
    imagePreview: '',
  };

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.apiService.getCategories(this.currentPage, this.searchQuery).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.categories = [...response.data];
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

  onSearch() {
    this.currentPage = 1;
    this.loadCategories();
  }

  clearSearch() {
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadCategories();
  }

  // Modal functions
  openAddModal() {
    this.isEditMode = false;
    this.editingItem = null;
    this.resetForm();
    this.showModal = true;
    this.cdr.detectChanges();
  }

  openEditModal(item: any) {
    this.isEditMode = true;
    this.editingItem = item;
    this.formData = {
      title: item.title || '',
      slug: item.slug || '',
      description: item.description || '',
      displayOrder: item.display_order || 1,
      isActive: item.is_active,
      imageFile: null,
      imagePreview: item.image_url || '',
    };
    this.showModal = true;
    this.cdr.detectChanges();
  }

  closeModal() {
    this.showModal = false;
    this.resetForm();
    this.cdr.detectChanges();
  }

  resetForm() {
    this.formData = {
      title: '',
      slug: '',
      description: '',
      displayOrder: 1,
      isActive: 1,
      imageFile: null,
      imagePreview: '',
    };
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.formData.imageFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.formData.imagePreview = e.target.result;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(file);
    }
  }

  generateSlug() {
    if (this.formData.title) {
      this.formData.slug = this.formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
  }

  onSubmit() {
    if (!this.formData.title.trim()) {
      this.toastr.error('Title is required', 'Validation Error');
      return;
    }

    if (!this.formData.description.trim()) {
      this.toastr.error('Description is required', 'Validation Error');
      return;
    }

    this.isSaving = true;
    this.cdr.detectChanges();

    if (this.isEditMode) {
      this.updateCategory();
    } else {
      this.createCategory();
    }
  }

  createCategory() {
    const slug =
      this.formData.slug || this.formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    this.apiService
      .createCategory(
        this.formData.title.trim(),
        this.formData.description.trim(),
        slug,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success('Category created successfully!', 'Success');
            this.closeModal();
            this.loadCategories();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to create category',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message || error.message || 'Failed to create category. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  updateCategory() {
    const slug =
      this.formData.slug || this.formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    this.apiService
      .updateCategory(
        this.editingItem.id,
        this.formData.title.trim(),
        this.formData.description.trim(),
        slug,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success('Category updated successfully!', 'Success');
            this.closeModal();
            this.loadCategories();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to update category',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message || error.message || 'Failed to update category. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  // Pagination
  get visiblePages(): number[] {
    const pages: number[] = [];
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

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadCategories();
    }
  }

  previousPage() {
    this.goToPage(this.currentPage - 1);
  }

  nextPage() {
    this.goToPage(this.currentPage + 1);
  }

  get showingFrom(): number {
    return this.totalItems > 0 ? (this.currentPage - 1) * this.itemsPerPage + 1 : 0;
  }

  get showingTo(): number {
    return Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }
}

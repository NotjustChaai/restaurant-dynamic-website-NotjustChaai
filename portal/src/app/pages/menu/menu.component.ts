import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  providers: [ApiService],
})
export class MenuComponent implements OnInit {
  menuItems: any = [];

  // Categories for dropdown
  categories: any[] = [];

  // Menu Page Info
  menuPageId: number | null = null;
  menuPageTitle = '';
  menuPageDescription = '';
  isSavingPage = false;

  // Loading states
  isLoading: any = false;
  isSaving: any = false;

  // Pagination
  currentPage: any = 1;
  totalPages: any = 1;
  totalItems: any = 0;
  itemsPerPage: any = 15;

  // Search
  searchQuery: any = '';

  // Modal state
  showModal: any = false;
  isEditMode: any = false;
  editingItem: any = null;

  // Form data
  formData: any = {
    categoryId: 0,
    title: '',
    slug: '',
    description: '',
    rating: 5,
    basePrice: 0,
    discountedPrice: 0,
    isVeg: 1,
    isEgg: 0,
    displayOrder: 1,
    isActive: 1,
    imageFile: null,
    imagePreview: '',
  };

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    this.loadCategories();
    this.loadMenuItems();
    this.loadMenuPage();
  }

  loadCategories() {
    this.apiService.getCategoryDropdown().subscribe({
      next: (response: any) => {
        if (response.success) {
          this.categories = response.data || [];
        }
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Failed to load categories:', error);
      },
    });
  }

  loadMenuPage() {
    this.apiService.getMenuPage().subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          this.menuPageId = response.data.id || null;
          this.menuPageTitle = response.data.menu_page_title || '';
          this.menuPageDescription = response.data.menu_page_description || '';
        }
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Failed to load menu page info:', error);
      },
    });
  }

  saveMenuPage() {
    this.isSavingPage = true;
    this.cdr.detectChanges();

    const request$ = this.menuPageId
      ? this.apiService.updateMenuPage(this.menuPageTitle, this.menuPageDescription)
      : this.apiService.saveMenuPage(this.menuPageTitle, this.menuPageDescription);

    request$.subscribe({
      next: (response: any) => {
        if (response.success) {
          this.toastr.success('Menu page info saved successfully!', 'Success');
          if (!this.menuPageId && response.data?.id) {
            this.menuPageId = response.data.id;
          }
        } else {
          this.toastr.error(response.error || response.message || 'Failed to save', 'Error');
        }
        this.isSavingPage = false;
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('API Error:', error);
        const errorMsg = error.error?.message || error.message || 'Failed to save menu page info';
        this.toastr.error(errorMsg, 'Error');
        this.isSavingPage = false;
        this.cdr.detectChanges();
      },
    });
  }

  getCategoryName(categoryId: number): string {
    const category = this.categories.find((c) => c.id === categoryId);
    return category ? category.title : '-';
  }

  loadMenuItems() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.apiService.getMenuItems(this.currentPage, this.searchQuery).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.menuItems = [...response.data];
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
    this.loadMenuItems();
  }

  clearSearch() {
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadMenuItems();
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
      categoryId: item.category_id || 0,
      title: item.title || '',
      slug: item.slug || '',
      description: item.description || '',
      rating: parseFloat(item.rating) || 5,
      basePrice: parseFloat(item.base_price) || 0,
      discountedPrice: parseFloat(item.discounted_price) || 0,
      isVeg: item.is_veg,
      isEgg: item.is_egg,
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
      categoryId: 0,
      title: '',
      slug: '',
      description: '',
      rating: 5,
      basePrice: 0,
      discountedPrice: 0,
      isVeg: 1,
      isEgg: 0,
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

    if (!this.isEditMode && !this.formData.imageFile) {
      this.toastr.error('Image is required for new menu item', 'Validation Error');
      return;
    }

    this.isSaving = true;
    this.cdr.detectChanges();

    if (this.isEditMode) {
      this.updateMenuItem();
    } else {
      this.createMenuItem();
    }
  }

  createMenuItem() {
    const slug =
      this.formData.slug || this.formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    this.apiService
      .createMenu(
        this.formData.categoryId,
        this.formData.title.trim(),
        slug,
        this.formData.description.trim(),
        this.formData.rating,
        this.formData.discountedPrice,
        this.formData.basePrice,
        this.formData.isVeg,
        this.formData.isEgg,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success('Menu item created successfully!', 'Success');
            this.closeModal();
            this.loadMenuItems();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to create menu item',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message ||
            error.message ||
            'Failed to create menu item. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  updateMenuItem() {
    const slug =
      this.formData.slug || this.formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    this.apiService
      .updateMenu(
        this.editingItem.id,
        this.formData.categoryId,
        this.formData.title.trim(),
        slug,
        this.formData.description.trim(),
        this.formData.rating,
        this.formData.discountedPrice,
        this.formData.basePrice,
        this.formData.isVeg,
        this.formData.isEgg,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success('Menu item updated successfully!', 'Success');
            this.closeModal();
            this.loadMenuItems();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to update menu item',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message ||
            error.message ||
            'Failed to update menu item. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  // Pagination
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
      this.loadMenuItems();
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

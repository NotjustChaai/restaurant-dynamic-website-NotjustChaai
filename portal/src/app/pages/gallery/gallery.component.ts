import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css'],
  providers: [ApiService],
})
export class GalleryComponent implements OnInit {
  // Gallery list
  galleryItems: any = [];
  isLoading: any = false;

  // Pagination
  currentPage: any = 1;
  totalPages: any = 1;
  totalItems: any = 0;

  // Search
  searchQuery: any = '';

  // Modal state
  showModal: any = false;
  isEditMode: any = false;
  editingGallery: any = null;
  isSaving: any = false;

  // Form data
  formData: any = {
    title: '',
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
    this.loadGallery();
  }

  loadGallery() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.apiService.getGallery(this.currentPage, this.searchQuery).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.galleryItems = [...response.data];
          this.totalPages = response.pagination.total_pages;
          this.totalItems = response.pagination.total_data;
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
    this.loadGallery();
  }

  // Modal functions
  openAddModal() {
    this.isEditMode = false;
    this.editingGallery = null;
    this.resetForm();
    this.showModal = true;
    this.cdr.detectChanges();
  }

  openEditModal(item: any) {
    this.isEditMode = true;
    this.editingGallery = item;
    this.formData = {
      title: item.title || '',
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

  onSubmit() {
    this.isSaving = true;
    this.cdr.detectChanges();

    if (this.isEditMode) {
      this.updateGallery();
    } else {
      this.createGallery();
    }
  }

  createGallery() {
    this.apiService
      .createGallery(
        this.formData.title,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success(response.message || 'Gallery created successfully', 'Success');
            this.closeModal();
            this.loadGallery();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to create gallery',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message || error.message || 'Failed to create gallery. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  updateGallery() {
    this.apiService
      .updateGallery(
        this.editingGallery.id,
        this.formData.title,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success(response.message || 'Gallery updated successfully', 'Success');
            this.closeModal();
            this.loadGallery();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to update gallery',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message || error.message || 'Failed to update gallery. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  goToPage(page: any) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadGallery();
    }
  }

  previousPage() {
    this.goToPage(this.currentPage - 1);
  }

  nextPage() {
    this.goToPage(this.currentPage + 1);
  }
}

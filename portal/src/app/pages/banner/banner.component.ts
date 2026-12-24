import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.css'],
  providers: [ApiService],
})
export class BannerComponent implements OnInit {
  // Banners list
  banners: any = [];
  isLoading: any = false;

  // Modal state
  showModal: any = false;
  isEditMode: any = false;
  editingBanner: any = null;
  isSaving: any = false;

  // Form data
  formData: any = {
    title: '',
    shortDescription: '',
    longDescription: '',
    displayOrder: 1,
    isActive: 1,
    imageFile: null,
    imagePreview: '',
    foregroundImageFile: null,
    foregroundImagePreview: '',
  };

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    this.loadBanners();
  }

  loadBanners() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.apiService.getBanners().subscribe({
      next: (response: any) => {
        if (response.success) {
          this.banners = [...response.data];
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

  // Modal functions
  openAddModal() {
    this.isEditMode = false;
    this.editingBanner = null;
    this.resetForm();
    this.showModal = true;
    this.cdr.detectChanges();
  }

  openEditModal(banner: any) {
    this.isEditMode = true;
    this.editingBanner = banner;
    this.formData = {
      title: banner.title || '',
      shortDescription: banner.short_description || '',
      longDescription: banner.long_description || '',
      displayOrder: banner.display_order || 1,
      isActive: banner.is_active,
      imageFile: null,
      imagePreview: banner.image_url || '',
      foregroundImageFile: null,
      foregroundImagePreview: banner.foreground_image || '',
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
      shortDescription: '',
      longDescription: '',
      displayOrder: 1,
      isActive: 1,
      imageFile: null,
      imagePreview: '',
      foregroundImageFile: null,
      foregroundImagePreview: '',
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

  onForegroundImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.formData.foregroundImageFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.formData.foregroundImagePreview = e.target.result;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (!this.formData.title.trim()) {
      this.toastr.error('Banner title is required', 'Validation Error');
      return;
    }

    if (!this.formData.shortDescription.trim()) {
      this.toastr.error('Short description is required', 'Validation Error');
      return;
    }

    this.isSaving = true;
    this.cdr.detectChanges();

    if (this.isEditMode) {
      this.updateBanner();
    } else {
      this.createBanner();
    }
  }

  createBanner() {
    this.apiService
      .createBanner(
        this.formData.title.trim(),
        this.formData.shortDescription.trim(),
        this.formData.longDescription.trim(),
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
        this.formData.foregroundImageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success(response.message || 'Banner created successfully', 'Success');
            this.closeModal();
            this.loadBanners();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to create banner',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message || error.message || 'Failed to create banner. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  updateBanner() {
    this.apiService
      .updateBanner(
        this.editingBanner.id,
        this.formData.title.trim(),
        this.formData.shortDescription.trim(),
        this.formData.longDescription.trim(),
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
        this.formData.foregroundImageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success(response.message || 'Banner updated successfully', 'Success');
            this.closeModal();
            this.loadBanners();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to update banner',
              'Error',
            );
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('API Error:', error);
          const errorMsg =
            error.error?.message || error.message || 'Failed to update banner. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }
}

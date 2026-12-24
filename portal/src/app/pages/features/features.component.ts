import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.css'],
  providers: [ApiService],
})
export class FeaturesComponent implements OnInit {
  features: any[] = [];

  // Loading & Error states
  isLoading = false;
  isSaving = false;

  // Modal state
  showModal = false;
  isEditMode = false;
  editingItem: any = null;

  // Form data
  formData = {
    title: '',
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
    this.loadFeatures();
  }

  loadFeatures() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.apiService.getFeatures().subscribe({
      next: (response: any) => {
        if (response.success) {
          this.features = response.data || [];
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
      description: '',
      displayOrder: 1,
      isActive: 1,
      imageFile: null,
      imagePreview: '',
    };
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.formData.imageFile = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        this.formData.imagePreview = e.target?.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  removeImage() {
    this.formData.imageFile = null;
    this.formData.imagePreview = '';
    this.cdr.detectChanges();
  }

  onSubmit() {
    // Validate
    if (!this.formData.title.trim()) {
      this.toastr.warning('Please enter a title', 'Validation');
      return;
    }

    if (!this.formData.description.trim()) {
      this.toastr.warning('Please enter a description', 'Validation');
      return;
    }

    this.isSaving = true;
    this.cdr.detectChanges();

    if (this.isEditMode && this.editingItem) {
      // Update feature
      this.apiService
        .updateFeature(
          this.editingItem.id,
          this.formData.title,
          this.formData.description,
          this.formData.displayOrder,
          this.formData.isActive,
          this.formData.imageFile,
        )
        .subscribe({
          next: (response: any) => {
            this.isSaving = false;
            if (response.success) {
              this.toastr.success('Feature updated successfully!', 'Success');
              this.closeModal();
              this.loadFeatures();
            } else {
              const errorMsg = response.error || response.message || 'Failed to update feature';
              this.toastr.error(errorMsg, 'Error');
            }
            this.cdr.detectChanges();
          },
          error: (error: any) => {
            const errorMsg =
              error.error?.message ||
              error.message ||
              'Failed to update feature. Please try again.';
            this.toastr.error(errorMsg, 'Error');
            this.isSaving = false;
            this.cdr.detectChanges();
          },
        });
    } else {
      // Create feature
      this.apiService
        .createFeature(
          this.formData.title,
          this.formData.description,
          this.formData.displayOrder,
          this.formData.isActive,
          this.formData.imageFile,
        )
        .subscribe({
          next: (response: any) => {
            this.isSaving = false;
            if (response.success) {
              this.toastr.success('Feature created successfully!', 'Success');
              this.closeModal();
              this.loadFeatures();
            } else {
              const errorMsg = response.error || response.message || 'Failed to create feature';
              this.toastr.error(errorMsg, 'Error');
            }
            this.cdr.detectChanges();
          },
          error: (error: any) => {
            const errorMsg =
              error.error?.message ||
              error.message ||
              'Failed to create feature. Please try again.';
            this.toastr.error(errorMsg, 'Error');
            this.isSaving = false;
            this.cdr.detectChanges();
          },
        });
    }
  }
}

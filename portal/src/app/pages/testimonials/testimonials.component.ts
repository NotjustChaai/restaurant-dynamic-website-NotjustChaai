import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css'],
  providers: [ApiService],
})
export class TestimonialsComponent implements OnInit {
  testimonials: any = [];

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
  editingTestimonial: any = null;

  // Form data
  formData: any = {
    name: '',
    location: '',
    description: '',
    rating: 5,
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
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.apiService.getTestimonials(this.currentPage, this.searchQuery).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.testimonials = [...response.data];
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
    this.loadTestimonials();
  }

  clearSearch() {
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadTestimonials();
  }

  // Modal functions
  openAddModal() {
    this.isEditMode = false;
    this.editingTestimonial = null;
    this.resetForm();
    this.showModal = true;
    this.cdr.detectChanges();
  }

  openEditModal(testimonial: any) {
    this.isEditMode = true;
    this.editingTestimonial = testimonial;
    this.formData = {
      name: testimonial.name || '',
      location: testimonial.location || '',
      description: testimonial.description || '',
      rating: parseFloat(testimonial.rating) || 5,
      displayOrder: testimonial.display_order || 1,
      isActive: testimonial.is_active,
      imageFile: null,
      imagePreview: testimonial.image_url || '',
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
      name: '',
      location: '',
      description: '',
      rating: 5,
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

  setRating(rating: number) {
    this.formData.rating = rating;
    this.cdr.detectChanges();
  }

  onSubmit() {
    if (!this.formData.name.trim()) {
      this.toastr.error('Name is required', 'Validation Error');
      return;
    }

    if (!this.formData.description.trim()) {
      this.toastr.error('Description is required', 'Validation Error');
      return;
    }

    this.isSaving = true;
    this.cdr.detectChanges();

    if (this.isEditMode) {
      this.updateTestimonial();
    } else {
      this.createTestimonial();
    }
  }

  createTestimonial() {
    this.apiService
      .createTestimonial(
        this.formData.name.trim(),
        this.formData.location.trim(),
        this.formData.description.trim(),
        this.formData.rating,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success('Testimonial created successfully!', 'Success');
            this.closeModal();
            this.loadTestimonials();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to create testimonial',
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
            'Failed to create testimonial. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
  }

  updateTestimonial() {
    this.apiService
      .updateTestimonial(
        this.editingTestimonial.id,
        this.formData.name.trim(),
        this.formData.location.trim(),
        this.formData.description.trim(),
        this.formData.rating,
        this.formData.displayOrder,
        this.formData.isActive,
        this.formData.imageFile,
      )
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success('Testimonial updated successfully!', 'Success');
            this.closeModal();
            this.loadTestimonials();
          } else {
            this.toastr.error(
              response.error || response.message || 'Failed to update testimonial',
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
            'Failed to update testimonial. Please try again.';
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
      this.loadTestimonials();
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

  // Helper to display stars
  getStars(rating: any): any[] {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push('full');
    }
    if (hasHalfStar) {
      stars.push('half');
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push('empty');
    }
    return stars;
  }
}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css'],
  providers: [ApiService],
})
export class AboutUsComponent implements OnInit {
  // State
  isLoading = false;
  isSaving = false;
  aboutId: any = null;

  // Form Data
  formData = {
    restaurantName: '',
    aboutUsTagline: '',
    aboutUsImage: null as File | null,
    aboutUsImagePreview: '',

    // Cooking Section
    cookingTitle: '',
    cookingDescription: '',
    cookingImage: null as File | null,
    cookingImagePreview: '',

    // Cooking Features
    cookingFeature1Title: '',
    cookingFeature1Desc: '',
    cookingFeature1Image: null as File | null,
    cookingFeature1ImagePreview: '',

    cookingFeature2Title: '',
    cookingFeature2Desc: '',
    cookingFeature2Image: null as File | null,
    cookingFeature2ImagePreview: '',

    // Story Section
    storyTagline: '',
    storyDesc: '',
    storyImage: null as File | null,
    storyImagePreview: '',

    // Vision Section
    visionDesc: '',
    visionImage: null as File | null,
    visionImagePreview: '',

    // Mission Section
    missionTitle: '',
    missionDesc: '',

    // Mission Features
    missionFeature1Title: '',
    missionFeature1Desc: '',
    missionFeature1Image: null as File | null,
    missionFeature1ImagePreview: '',

    missionFeature2Title: '',
    missionFeature2Desc: '',
    missionFeature2Image: null as File | null,
    missionFeature2ImagePreview: '',

    missionFeature3Title: '',
    missionFeature3Desc: '',
    missionFeature3Image: null as File | null,
    missionFeature3ImagePreview: '',

    missionFeature4Title: '',
    missionFeature4Desc: '',
    missionFeature4Image: null as File | null,
    missionFeature4ImagePreview: '',
  };

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    this.loadAboutData();
  }

  loadAboutData(): void {
    this.isLoading = true;
    this.apiService.getAboutSettings().subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          const data = response.data;
          this.aboutId = data.id || null;

          // Populate form data
          this.formData.restaurantName = data.restaurant_name || '';
          this.formData.aboutUsTagline = data.about_us_tagline || '';
          this.formData.aboutUsImagePreview = data.about_us_image || '';

          // Cooking Section
          this.formData.cookingTitle = data.cooking_title || '';
          this.formData.cookingDescription = data.cooking_description || '';
          this.formData.cookingImagePreview = data.cooking_image || '';
          this.formData.cookingFeature1Title = data.cooking_feature1_title || '';
          this.formData.cookingFeature1Desc = data.cooking_feature1_desc || '';
          this.formData.cookingFeature1ImagePreview = data.cooking_feature1_image || '';
          this.formData.cookingFeature2Title = data.cooking_feature2_title || '';
          this.formData.cookingFeature2Desc = data.cooking_feature2_desc || '';
          this.formData.cookingFeature2ImagePreview = data.cooking_feature2_image || '';

          // Story Section
          this.formData.storyTagline = data.story_tagline || '';
          this.formData.storyDesc = data.story_desc || '';
          this.formData.storyImagePreview = data.story_image || '';

          // Vision Section
          this.formData.visionDesc = data.vision_desc || '';
          this.formData.visionImagePreview = data.vision_image || '';

          // Mission Section
          this.formData.missionTitle = data.mission_title || '';
          this.formData.missionDesc = data.mission_desc || '';
          this.formData.missionFeature1Title = data.mission_feature1_title || '';
          this.formData.missionFeature1Desc = data.mission_feature1_desc || '';
          this.formData.missionFeature1ImagePreview = data.mission_feature1_image || '';
          this.formData.missionFeature2Title = data.mission_feature2_title || '';
          this.formData.missionFeature2Desc = data.mission_feature2_desc || '';
          this.formData.missionFeature2ImagePreview = data.mission_feature2_image || '';
          this.formData.missionFeature3Title = data.mission_feature3_title || '';
          this.formData.missionFeature3Desc = data.mission_feature3_desc || '';
          this.formData.missionFeature3ImagePreview = data.mission_feature3_image || '';
          this.formData.missionFeature4Title = data.mission_feature4_title || '';
          this.formData.missionFeature4Desc = data.mission_feature4_desc || '';
          this.formData.missionFeature4ImagePreview = data.mission_feature4_image || '';
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastr.error('Failed to load data', 'Error');
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  onImageSelected(event: Event, field: string): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();

      reader.onload = (e) => {
        (this.formData as any)[field] = file;
        (this.formData as any)[field + 'Preview'] = e.target?.result as string;
        this.cdr.detectChanges();
      };

      reader.readAsDataURL(file);
      input.value = '';
    }
  }

  removeImage(field: string): void {
    (this.formData as any)[field] = null;
    (this.formData as any)[field + 'Preview'] = '';
    this.cdr.detectChanges();
  }

  onSave(): void {
    this.isSaving = true;
    this.cdr.detectChanges();

    if (this.aboutId) {
      // First fetch current data, then update with merged data
      this.apiService.getAboutById(this.aboutId).subscribe({
        next: (response: any) => {
          if (response.success && response.data) {
            const currentData = response.data;
            // Merge: use form value if set, otherwise keep current value
            const aboutData = {
              restaurantName: this.formData.restaurantName || currentData.restaurant_name || '',
              aboutUsTagline: this.formData.aboutUsTagline || currentData.about_us_tagline || '',
              aboutUsImage: this.formData.aboutUsImage,
              cookingTitle: this.formData.cookingTitle || currentData.cooking_title || '',
              cookingDescription:
                this.formData.cookingDescription || currentData.cooking_description || '',
              cookingImage: this.formData.cookingImage,
              cookingFeature1Title:
                this.formData.cookingFeature1Title || currentData.cooking_feature1_title || '',
              cookingFeature1Desc:
                this.formData.cookingFeature1Desc || currentData.cooking_feature1_desc || '',
              cookingFeature1Image: this.formData.cookingFeature1Image,
              cookingFeature2Title:
                this.formData.cookingFeature2Title || currentData.cooking_feature2_title || '',
              cookingFeature2Desc:
                this.formData.cookingFeature2Desc || currentData.cooking_feature2_desc || '',
              cookingFeature2Image: this.formData.cookingFeature2Image,
              storyTagline: this.formData.storyTagline || currentData.story_tagline || '',
              storyDesc: this.formData.storyDesc || currentData.story_desc || '',
              storyImage: this.formData.storyImage,
              visionDesc: this.formData.visionDesc || currentData.vision_desc || '',
              visionImage: this.formData.visionImage,
              missionTitle: this.formData.missionTitle || currentData.mission_title || '',
              missionDesc: this.formData.missionDesc || currentData.mission_desc || '',
              missionFeature1Title:
                this.formData.missionFeature1Title || currentData.mission_feature1_title || '',
              missionFeature1Desc:
                this.formData.missionFeature1Desc || currentData.mission_feature1_desc || '',
              missionFeature1Image: this.formData.missionFeature1Image,
              missionFeature2Title:
                this.formData.missionFeature2Title || currentData.mission_feature2_title || '',
              missionFeature2Desc:
                this.formData.missionFeature2Desc || currentData.mission_feature2_desc || '',
              missionFeature2Image: this.formData.missionFeature2Image,
              missionFeature3Title:
                this.formData.missionFeature3Title || currentData.mission_feature3_title || '',
              missionFeature3Desc:
                this.formData.missionFeature3Desc || currentData.mission_feature3_desc || '',
              missionFeature3Image: this.formData.missionFeature3Image,
              missionFeature4Title:
                this.formData.missionFeature4Title || currentData.mission_feature4_title || '',
              missionFeature4Desc:
                this.formData.missionFeature4Desc || currentData.mission_feature4_desc || '',
              missionFeature4Image: this.formData.missionFeature4Image,
            };
            this.performUpdate(aboutData, currentData);
          } else {
            this.toastr.error('Failed to fetch current data', 'Error');
            this.isSaving = false;
            this.cdr.detectChanges();
          }
        },
        error: (error: any) => {
          console.error('Fetch Error:', error);
          const errorMsg = error.error?.message || error.message || 'Failed to fetch current data';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
    } else {
      // Create new
      const aboutData = {
        restaurantName: this.formData.restaurantName,
        aboutUsTagline: this.formData.aboutUsTagline,
        aboutUsImage: this.formData.aboutUsImage,
        cookingTitle: this.formData.cookingTitle,
        cookingDescription: this.formData.cookingDescription,
        cookingImage: this.formData.cookingImage,
        cookingFeature1Title: this.formData.cookingFeature1Title,
        cookingFeature1Desc: this.formData.cookingFeature1Desc,
        cookingFeature1Image: this.formData.cookingFeature1Image,
        cookingFeature2Title: this.formData.cookingFeature2Title,
        cookingFeature2Desc: this.formData.cookingFeature2Desc,
        cookingFeature2Image: this.formData.cookingFeature2Image,
        storyTagline: this.formData.storyTagline,
        storyDesc: this.formData.storyDesc,
        storyImage: this.formData.storyImage,
        visionDesc: this.formData.visionDesc,
        visionImage: this.formData.visionImage,
        missionTitle: this.formData.missionTitle,
        missionDesc: this.formData.missionDesc,
        missionFeature1Title: this.formData.missionFeature1Title,
        missionFeature1Desc: this.formData.missionFeature1Desc,
        missionFeature1Image: this.formData.missionFeature1Image,
        missionFeature2Title: this.formData.missionFeature2Title,
        missionFeature2Desc: this.formData.missionFeature2Desc,
        missionFeature2Image: this.formData.missionFeature2Image,
        missionFeature3Title: this.formData.missionFeature3Title,
        missionFeature3Desc: this.formData.missionFeature3Desc,
        missionFeature3Image: this.formData.missionFeature3Image,
        missionFeature4Title: this.formData.missionFeature4Title,
        missionFeature4Desc: this.formData.missionFeature4Desc,
        missionFeature4Image: this.formData.missionFeature4Image,
      };
      this.apiService.createAbout(aboutData).subscribe({
        next: (response: any) => {
          this.isSaving = false;
          if (response.success) {
            this.toastr.success('About Us created successfully!', 'Success');
            this.loadAboutData(); // Reload to get the new ID
          } else {
            const errorMsg = response.error || response.message || 'Failed to create';
            this.toastr.error(errorMsg, 'Error');
          }
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('Create Error:', error);
          const errorMsg =
            error.error?.message || error.message || 'Failed to create. Please try again.';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
    }
  }

  private performUpdate(aboutData: any, existingData: any): void {
    this.apiService.updateAbout(this.aboutId, aboutData, existingData).subscribe({
      next: (response: any) => {
        this.isSaving = false;
        if (response.success) {
          this.toastr.success('About Us updated successfully!', 'Success');
        } else {
          const errorMsg = response.error || response.message || 'Failed to update';
          this.toastr.error(errorMsg, 'Error');
        }
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Update Error:', error);
        const errorMsg =
          error.error?.message || error.message || 'Failed to update. Please try again.';
        this.toastr.error(errorMsg, 'Error');
        this.isSaving = false;
        this.cdr.detectChanges();
      },
    });
  }
}

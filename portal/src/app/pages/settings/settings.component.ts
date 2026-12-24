import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
})
export class SettingsComponent implements OnInit {
  settingsId: number | null = null;
  isLoading = true;
  isSaving = false;

  // App & Website Links
  appUrl = '';
  websiteUrl = '';

  // Social Links
  socialLinks = {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
    twitter: '',
  };

  // Timings (per-day schedule)
  timings: any[] = [];

  // 12hr time picker options
  hours: string[] = ['12', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'];
  minutes: string[] = ['00', '15', '30', '45'];

  // Location
  googleMapUrl = '';
  latitude = '';
  longitude = '';
  address = {
    houseNo: '',
    area: '',
    city: '',
    pincode: '',
  };

  // Contact
  contact = {
    phone: '',
    email: '',
  };

  // State field (additional)
  state = '';

  // Restaurant Logo
  restaurantLogo: File | null = null;
  restaurantLogoPreview = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.isLoading = true;
    this.apiService.getAboutSettings().subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          const data = response.data;
          this.settingsId = data.id || null;

          // App & Website Links
          this.appUrl = data.app_url || '';
          this.websiteUrl = data.website_url || '';

          // Social Links
          this.socialLinks.facebook = data.facebook_url || '';
          this.socialLinks.instagram = data.instagram_url || '';
          this.socialLinks.linkedin = data.linkedin_url || '';
          this.socialLinks.youtube = data.youtube_url || '';
          this.socialLinks.twitter = data.twitter_url || '';

          // Opening Hours (API uses opening_hours/closing_hours)
          // Legacy fields kept for backward compatibility
          // this.openingTime = data.opening_hours || '';
          // this.closingTime = data.closing_hours || '';

          // Timings (per-day schedule)
          if (data.timings && Array.isArray(data.timings)) {
            this.timings = data.timings.map((t: any) => ({
              day: t.day || '',
              isOpen: t.isOpen ?? true,
              morningOpen: t.morningOpen || '',
              morningClose: t.morningClose || '',
              eveningOpen: t.eveningOpen || '',
              eveningClose: t.eveningClose || '',
            }));
          } else {
            this.initDefaultTimings();
          }

          // Location (API uses map_url, houseno, address)
          this.googleMapUrl = data.map_url || '';
          this.latitude = data.latitude ? data.latitude.toString() : '';
          this.longitude = data.longitude ? data.longitude.toString() : '';
          this.address.houseNo = data.houseno || '';
          this.address.area = data.address || '';
          this.address.city = data.city || '';
          this.address.pincode = data.pincode ? data.pincode.toString() : '';
          this.state = data.state || '';

          // Contact (API uses phone, email)
          this.contact.phone = data.phone ? data.phone.toString() : '';
          this.contact.email = data.email || '';

          // Restaurant Logo
          this.restaurantLogoPreview = data.restaurant_logo || '';
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastr.error('Failed to load settings', 'Error');
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  initDefaultTimings(): void {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    this.timings = days.map((day) => ({
      day,
      isOpen: true,
      morningOpen: '',
      morningClose: '',
      eveningOpen: '',
      eveningClose: '',
    }));
  }

  capitalizeDay(day: string): string {
    return day.charAt(0).toUpperCase() + day.slice(1);
  }

  // Convert "HH:mm" (24hr) to { hour, minute, period }
  parse24to12(time24: string): { hour: string; minute: string; period: string } {
    if (!time24) return { hour: '', minute: '', period: 'AM' };
    const [hStr, mStr] = time24.split(':');
    let h = parseInt(hStr, 10);
    const period = h >= 12 ? 'PM' : 'AM';
    if (h === 0) h = 12;
    else if (h > 12) h -= 12;
    return {
      hour: h.toString().padStart(2, '0'),
      minute: mStr || '00',
      period,
    };
  }

  // Convert { hour, minute, period } back to "HH:mm" (24hr)
  build24from12(hour: string, minute: string, period: string): string {
    if (!hour || !minute) return '';
    let h = parseInt(hour, 10);
    if (period === 'AM' && h === 12) h = 0;
    else if (period === 'PM' && h !== 12) h += 12;
    return h.toString().padStart(2, '0') + ':' + minute;
  }

  // Get parsed parts for a timing field
  getTimePart(timing: any, field: string, part: string): string {
    const parsed = this.parse24to12(timing[field]);
    return (parsed as any)[part];
  }

  // Set time from select change
  onTimePartChange(timing: any, field: string, part: string, value: string): void {
    const parsed = this.parse24to12(timing[field]);
    (parsed as any)[part] = value;
    if (parsed.hour && parsed.minute) {
      timing[field] = this.build24from12(parsed.hour, parsed.minute, parsed.period);
    }
    this.cdr.detectChanges();
  }

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.restaurantLogo = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        this.restaurantLogoPreview = e.target?.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(this.restaurantLogo);
      input.value = '';
    }
  }

  removeLogo(): void {
    this.restaurantLogo = null;
    this.restaurantLogoPreview = '';
    this.cdr.detectChanges();
  }

  onSave(): void {
    this.isSaving = true;
    this.cdr.detectChanges();

    // Build timings payload - clean null values for closed slots
    const timingsPayload = this.timings.map((t) => ({
      day: t.day,
      isOpen: t.isOpen,
      morningOpen: t.isOpen && t.morningOpen ? t.morningOpen : null,
      morningClose: t.isOpen && t.morningClose ? t.morningClose : null,
      eveningOpen: t.isOpen && t.eveningOpen ? t.eveningOpen : null,
      eveningClose: t.isOpen && t.eveningClose ? t.eveningClose : null,
    }));

    if (this.settingsId) {
      // First fetch current data, then update with merged data
      this.apiService.getAboutById(this.settingsId).subscribe({
        next: (response: any) => {
          if (response.success && response.data) {
            const currentData = response.data;
            // Merge: use form value if set, otherwise keep current value
            const settingsData = {
              restaurantName: currentData.restaurant_name || '',
              appUrl: this.appUrl || currentData.app_url || '',
              websiteUrl: this.websiteUrl || currentData.website_url || '',
              facebookUrl: this.socialLinks.facebook || currentData.facebook_url || '',
              instagramUrl: this.socialLinks.instagram || currentData.instagram_url || '',
              linkedinUrl: this.socialLinks.linkedin || currentData.linkedin_url || '',
              youtubeUrl: this.socialLinks.youtube || currentData.youtube_url || '',
              twitterUrl: this.socialLinks.twitter || currentData.twitter_url || '',
              timings: timingsPayload,
              mapUrl: this.googleMapUrl || currentData.map_url || '',
              latitude:
                this.latitude || (currentData.latitude ? currentData.latitude.toString() : ''),
              longitude:
                this.longitude || (currentData.longitude ? currentData.longitude.toString() : ''),
              houseNo: this.address.houseNo || currentData.houseno || '',
              address: this.address.area || currentData.address || '',
              city: this.address.city || currentData.city || '',
              state: this.state || currentData.state || '',
              pincode:
                this.address.pincode || (currentData.pincode ? currentData.pincode.toString() : ''),
              phone: this.contact.phone || (currentData.phone ? currentData.phone.toString() : ''),
              email: this.contact.email || currentData.email || '',
              restaurantLogo: this.restaurantLogo,
            };
            this.performSettingsUpdate(settingsData, currentData);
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
      // Create new settings
      const settingsData = {
        restaurantName: '',
        appUrl: this.appUrl,
        websiteUrl: this.websiteUrl,
        facebookUrl: this.socialLinks.facebook,
        instagramUrl: this.socialLinks.instagram,
        linkedinUrl: this.socialLinks.linkedin,
        youtubeUrl: this.socialLinks.youtube,
        twitterUrl: this.socialLinks.twitter,
        timings: timingsPayload,
        mapUrl: this.googleMapUrl,
        latitude: this.latitude,
        longitude: this.longitude,
        houseNo: this.address.houseNo,
        address: this.address.area,
        city: this.address.city,
        state: this.state,
        pincode: this.address.pincode,
        phone: this.contact.phone,
        email: this.contact.email,
        restaurantLogo: this.restaurantLogo,
      };

      this.apiService.createSettings(settingsData).subscribe({
        next: (response: any) => {
          if (response.success) {
            this.toastr.success('Settings saved successfully!', 'Success');
            if (response.data?.id) {
              this.settingsId = response.data.id;
            }
          } else {
            const errorMsg = response.error || response.message || 'Failed to save settings';
            this.toastr.error(errorMsg, 'Error');
          }
          this.isSaving = false;
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          const errorMsg =
            error.error?.message || error.message || 'An error occurred while saving settings';
          this.toastr.error(errorMsg, 'Error');
          this.isSaving = false;
          this.cdr.detectChanges();
        },
      });
    }
  }

  private performSettingsUpdate(settingsData: any, existingData: any): void {
    this.apiService.updateSettings(this.settingsId, settingsData, existingData).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.toastr.success('Settings saved successfully!', 'Success');
        } else {
          const errorMsg = response.error || response.message || 'Failed to save settings';
          this.toastr.error(errorMsg, 'Error');
        }
        this.isSaving = false;
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        const errorMsg =
          error.error?.message || error.message || 'An error occurred while saving settings';
        this.toastr.error(errorMsg, 'Error');
        this.isSaving = false;
        this.cdr.detectChanges();
      },
    });
  }
}

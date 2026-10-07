import {
  Component,
  OnInit,
  ChangeDetectorRef,
  OnDestroy,
  NgZone,
  CUSTOM_ELEMENTS_SCHEMA,
  HostListener,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import {
  ApiService,
  MenuItem,
  Feature,
  Banner,
  Testimonial,
  RestaurantAbout,
} from '../../service/api';

import { Menusection } from '../../components/menusection/menusection';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Menusection],
  templateUrl: './home.html',
  styleUrl: './home.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Home implements OnInit, OnDestroy {
  appUrl: string = '';
  websiteUrl: string = '';

  // 🔥 About Us
  aboutData: RestaurantAbout | null = null;

galleryItems: any[] = [];
galleryLoading = true;
galleryError = false;

// =========================
// STATIC AMBIENCE IMAGES
// =========================
ambienceImages = [
  'assets/gallery/ambience1.webp',
  'assets/gallery/ambience2.webp',
  'assets/gallery/ambience3.webp',
  'assets/gallery/ambience4.jpg',
  'assets/gallery/ambience5.jpg',
  'assets/gallery/ambience6.jpg',
  'assets/gallery/ambience7.jpg',
  'assets/gallery/ambience8.jpg',
  'assets/gallery/ambience9.JPG',
  'assets/gallery/ambience10.jpg'
];

centerIndex = 0;
translateX = 0;
galleryInterval: any;

  // 💬 Testimonials
  testimonials: Testimonial[] = [];
  testimonialLoading = true;
  currentTestimonial = 0;
  testimonialInterval: any;

  itemsPerSlide = 3;
  interval: any;

  // 🍕 Menu
  menuItems: MenuItem[] = [];
  menuLoading = true;

  // ⭐ Features
  features: (Feature & { icon?: string })[] = [];
  featuresLoading = true;

mediaItems = [
  {
    title: 'The Media Talk',
    type: 'Podcast Thumbnail',
    thumbnail: 'assets/contribution/y-thambnail.png',
    videoUrl: 'https://www.youtube.com/embed/wrB4siV95d8',
  },
  {
    title: 'Bolbala',
    type: 'Bolbala Thumbnail',
    thumbnail: 'assets/contribution/Y-Bolbala.png',
    videoUrl: 'https://www.youtube.com/embed/Ze3ezKIzPs0',
  },
];

selectedVideo: SafeResourceUrl | null = null;
selectedVideoTitle = '';
isVideoModalOpen = false;

  // 🔥 Banner
  banners: (Banner & { foreground_image?: string | null })[] = [];
  bannerLoading = true;

  currentBannerIndex = 0;
  bannerInterval: any;

  config = {
    slidesPerView: 3,
    centeredSlides: true,
    loop: true,
    spaceBetween: 30,
  };
  awards = [
  {
    year: ' Sept 2025',
    title: 'Best Casual Dinning Café in Amar Colonu',
    organization: '@Food Icon Awards 2025  '
  },
  {
    year: 'Sept 2025',
    title: "Restaurant Entrepreneur Award Of The Year ",
    organization: 'By Ministry Of Food Processing & Industries, Govt. Of India'
  },
  {
    year: 'Dec 2025',
    title: 'Innovate Café Concept Award',
    organization: '@India Business Awards 2025'
  },

];

  heroBg = '';

  animateText = true;

constructor(
  private apiService: ApiService,
  private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
  private sanitizer: DomSanitizer,
) {}

  ngOnInit() {
    this.setItemsPerSlide();

    this.getAbout(); // 🔥 added
    this.getMenu();
    this.getFeatures();
    this.getBanners();
    this.getRestaurantLinks();
    this.getTestimonials();
    this.getGallery();

    window.addEventListener('resize', () => {
      this.setItemsPerSlide();
    });
  }

  ngOnDestroy() {
    clearInterval(this.interval);
    clearInterval(this.bannerInterval);
    clearInterval(this.galleryInterval);
    clearInterval(this.testimonialInterval);
  }
  @HostListener('window:resize')
  onResize() {
    this.setItemsPerSlide();
    this.updateGallerySlider();
  }

  openVideo(media: any) {
  this.selectedVideoTitle = media.title;

  this.selectedVideo =
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `${media.videoUrl}?autoplay=1&rel=0`
    );

  this.isVideoModalOpen = true;

  document.body.style.overflow = 'hidden';
}

closeVideo() {
  this.isVideoModalOpen = false;
  this.selectedVideo = null;
  this.selectedVideoTitle = '';

  document.body.style.overflow = '';
}

closeVideoOnBackdrop(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    this.closeVideo();
  }
}
  // =========================
  // ABOUT
  // =========================

  getAbout() {
    const cached = this.apiService.getCachedAbout();

    if (cached) {
      this.aboutData = cached;
    }

    this.apiService.getRestaurantAbout().subscribe({
      next: (res) => {
        this.aboutData = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('About API Error:', err);
      },
    });
  }

  // =========================
  // RESPONSIVE
  // =========================

  setItemsPerSlide() {
    const width = window.innerWidth;
    this.itemsPerSlide = width < 768 ? 1 : 3;
  }

  // =========================
  // TESTIMONIALS
  // =========================

  getTestimonials() {
    this.apiService.getTestimonials().subscribe({
      next: (res) => {
        this.testimonials = res;
        this.testimonialLoading = false;

        this.startTestimonialSlider();

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Testimonial API Error:', err);
        this.testimonialLoading = false;
      },
    });
  }

  startTestimonialSlider() {
    this.testimonialInterval = setInterval(() => {
      this.currentTestimonial =
        (this.currentTestimonial + 1) % this.testimonials.length;
    }, 3000);
  }

  getDots() {
    return new Array(this.testimonials.length);
  }

  // =========================
  // GALLERY
  // =========================
  getGallery() {
    this.galleryLoading = true;

    this.apiService.getGalleryItems().subscribe({
      next: (res: any) => {
        this.galleryItems = res || [];

        if (this.galleryItems.length > 0) {
          this.centerIndex = 0;

          setTimeout(() => {
            this.updateGallerySlider();
          });

          this.startGalleryAutoSlide();
        }

        this.galleryLoading = false;
      },
      error: () => {
        this.galleryError = true;
        this.galleryLoading = false;
      },
    });
  }

  startGalleryAutoSlide() {
    this.galleryInterval = setInterval(() => {
      this.centerIndex = (this.centerIndex + 1) % this.galleryItems.length;

      this.updateGallerySlider();
    }, 3000);
  }

  updateGallerySlider() {
    const slider = document.querySelector('.gallery-slider') as HTMLElement;

    if (!slider) return;

    const isMobile = window.innerWidth <= 768;

    const itemWidth = isMobile ? 235 : 305;
    // mobile: 220 width + 15 gap
    // desktop: 280 width + 25 gap

    const sliderWidth = slider.offsetWidth;

    this.translateX =
      sliderWidth / 2 - itemWidth / 2 - this.centerIndex * itemWidth;
  }

  // =========================
  // BANNER
  // =========================

  startBannerSlider() {
    this.ngZone.runOutsideAngular(() => {
      this.bannerInterval = setInterval(() => {
        this.ngZone.run(() => {
          if (this.banners.length > 0) {
            this.currentBannerIndex =
              (this.currentBannerIndex + 1) % this.banners.length;

            this.heroBg = encodeURI(
              this.banners[this.currentBannerIndex].image_url || '',
            );

            this.cdr.detectChanges();
          }
        });
      }, 3000);
    });
  }

  getBanners() {
    this.apiService.getBanners().subscribe({
      next: (res) => {
        this.banners = res;

        if (res?.length) {
          this.currentBannerIndex = 0;

          this.heroBg = encodeURI(res[0].image_url || '');

          this.startBannerSlider();
        }

        this.bannerLoading = false;

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Banner API Error:', err);
        this.bannerLoading = false;
      },
    });
  }

  // =========================
  // MENU
  // =========================

  getMenu() {
    this.apiService.getMenuItems().subscribe({
      next: (res) => {
        this.menuItems = res.slice(0, 6);

        this.menuLoading = false;

        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Menu API Error:', err);

        this.menuLoading = false;
      },
    });
  }

  // =========================
  // FEATURES
  // =========================

  getFeatures() {
    this.apiService.getFeatures().subscribe({
      next: (res) => {
        this.features = res.map((item, index) => ({
          ...item,
          icon: this.getIcon(index),
        }));

        this.featuresLoading = false;

        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Feature API Error:', err);

        this.featuresLoading = false;
      },
    });
  }

  // =========================
  // LINKS
  // =========================

  getRestaurantLinks() {
    const cached = this.apiService.getCachedAbout();

    if (cached) {
      this.appUrl = cached.app_url || '';

      this.websiteUrl = cached.website_url || '';
    } else {
      this.apiService.getRestaurantAbout().subscribe((data) => {
        this.appUrl = data.app_url || '';

        this.websiteUrl = data.website_url || '';

        this.cdr.markForCheck();
      });
    }
  }

  goToSlide(index: number) {
    this.currentBannerIndex = index;
  }

  getIcon(index: number): string {
    const icons = ['fa-pizza-slice', 'fa-user-check', 'fa-fire'];

    return icons[index % icons.length];
  }

  getStars(rating: string): number[] {
    return Array(Number(rating || 0)).fill(0);
  }

  triggerAnimation() {
    this.animateText = false;

    setTimeout(() => {
      this.animateText = true;
    }, 50);
  }
}

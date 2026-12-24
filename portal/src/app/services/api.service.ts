import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = environment.apiBaseUrl;

  private get restaurantId(): any {
    return localStorage.getItem('restaurant_id');
  }

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) {}

  // ============================================
  // DASHBOARD APIs
  // ============================================

  /**
   * Get Dashboard Enquiries List
   * @param page - Page number (default: 1)
   * @param filter - Filter by: daily, monthly, yearly (optional)
   * @param search - Search by name, email or phone (optional)
   */
  getEnquiries(page: any = 1, filter: any = '', search: any = ''): Observable<any> {
    const url = `${this.baseUrl}/admin/dashboard/list_enquiries`;

    const body: any = {
      page: page,
      rid: this.restaurantId,
    };

    if (filter) {
      body.filter = filter;
    }

    if (search && search.trim()) {
      body.search = search.trim();
    }

    return this.http.post<any>(url, body, this.httpOptions);
  }

  // ============================================
  // BANNER APIs
  // ============================================

  /**
   * Create Banner
   * @param title - Banner title
   * @param shortDescription - Short description
   * @param longDescription - Long description
   * @param displayOrder - Display order number
   * @param isActive - 1 for active, 0 for inactive
   * @param bannerImage - Background image file
   * @param foregroundImage - Foreground image file
   */
  createBanner(
    title: any,
    shortDescription: any,
    longDescription: any,
    displayOrder: any,
    isActive: any,
    bannerImage: any,
    foregroundImage: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/banner/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('short_description', shortDescription);
    formData.append('long_description', longDescription);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (bannerImage) {
      formData.append('banner', bannerImage);
    }

    if (foregroundImage) {
      formData.append('foreground_image', foregroundImage);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Get List of Banners
   */
  getBanners(): Observable<any> {
    const url = `${this.baseUrl}/admin/banner/list`;
    const body = { rid: this.restaurantId };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Update Banner
   * @param bannerId - Banner ID to update
   * @param title - Banner title
   * @param shortDescription - Short description
   * @param longDescription - Long description
   * @param displayOrder - Display order number
   * @param isActive - 1 for active, 0 for inactive
   * @param bannerImage - Background image file (optional)
   * @param foregroundImage - Foreground image file (optional)
   */
  updateBanner(
    bannerId: any,
    title: any,
    shortDescription: any,
    longDescription: any,
    displayOrder: any,
    isActive: any,
    bannerImage: any,
    foregroundImage: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/banner/update`;

    const formData = new FormData();
    formData.append('banner_id', bannerId.toString());
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('short_description', shortDescription);
    formData.append('long_description', longDescription);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (bannerImage) {
      formData.append('banner', bannerImage);
    }

    if (foregroundImage) {
      formData.append('foreground_image', foregroundImage);
    }

    return this.http.post<any>(url, formData);
  }

  // ============================================
  // FEATURES APIs
  // ============================================

  /**
   * Create Feature
   * @param title - Feature title
   * @param description - Feature description
   * @param displayOrder - Display order number
   * @param isActive - 1 for active, 0 for inactive
   * @param imageFile - Image file
   */
  createFeature(
    title: any,
    description: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/feature/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('description', description);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Get List of Features
   */
  getFeatures(): Observable<any> {
    const url = `${this.baseUrl}/admin/feature/list`;
    const body = { rid: this.restaurantId };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Update Feature
   * @param featureId - Feature ID to update
   * @param title - Feature title
   * @param description - Feature description
   * @param displayOrder - Display order number
   * @param isActive - 1 for active, 0 for inactive
   * @param imageFile - Image file (optional)
   */
  updateFeature(
    featureId: any,
    title: any,
    description: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/feature/update`;

    const formData = new FormData();
    formData.append('feature_id', featureId.toString());
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('description', description);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  // ============================================
  // CATEGORY APIs
  // ============================================

  /**
   * Create Category
   */
  createCategory(
    title: any,
    description: any,
    slug: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/category/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('description', description);
    formData.append('slug', slug);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Get List of Categories
   */
  getCategories(page: any = 1, search: any = ''): Observable<any> {
    const url = `${this.baseUrl}/admin/category/list`;
    const body: any = {
      rid: this.restaurantId,
      page: page,
    };

    if (search && search.trim()) {
      body.search = search.trim();
    }

    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Get Category Detail by ID
   */
  getCategoryById(categoryId: number): Observable<any> {
    const url = `${this.baseUrl}/admin/category/get`;
    const body = { category_id: categoryId };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Update Category
   */
  updateCategory(
    categoryId: any,
    title: any,
    description: any,
    slug: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/category/update`;

    const formData = new FormData();
    formData.append('category_id', categoryId.toString());
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('description', description);
    formData.append('slug', slug);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Get Category Dropdown (for Menu selection)
   */
  getCategoryDropdown(): Observable<any> {
    const url = `${this.baseUrl}/admin/category/dropdown`;
    const body = { rid: this.restaurantId };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  // ============================================
  // MENU APIs
  // ============================================

  /**
   * Get Menu Page Info (title & description)
   */
  getMenuPage(): Observable<any> {
    const url = `${this.baseUrl}/admin/menu/menupage/get`;
    const body = { rid: this.restaurantId };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Save/Update Menu Page Info (title & description)
   */
  saveMenuPage(menuPageTitle: string, menuPageDescription: string): Observable<any> {
    const url = `${this.baseUrl}/admin/menu/menupage/create`;
    const body = {
      rid: this.restaurantId,
      menu_page_title: menuPageTitle,
      menu_page_description: menuPageDescription,
    };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  updateMenuPage(menuPageTitle: string, menuPageDescription: string): Observable<any> {
    const url = `${this.baseUrl}/admin/menu/menupage/update`;
    const body = {
      rid: this.restaurantId,
      menu_page_title: menuPageTitle,
      menu_page_description: menuPageDescription,
    };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Create Menu Item
   */
  createMenu(
    categoryId: any,
    title: any,
    slug: any,
    description: any,
    rating: any,
    discountedPrice: any,
    basePrice: any,
    isVeg: any,
    isEgg: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/menu/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('category_id', categoryId.toString());
    formData.append('title', title);
    formData.append('slug', slug);
    formData.append('description', description);
    formData.append('rating', rating.toString());
    formData.append('discounted_price', discountedPrice.toString());
    formData.append('base_price', basePrice.toString());
    formData.append('is_veg', isVeg.toString());
    formData.append('is_egg', isEgg.toString());
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Get List of Menu Items
   */
  getMenuItems(page: any = 1, search: any = ''): Observable<any> {
    const url = `${this.baseUrl}/admin/menu/list`;
    const body: any = {
      rid: this.restaurantId,
      page: page,
    };

    if (search && search.trim()) {
      body.search = search.trim();
    }

    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Update Menu Item
   */
  updateMenu(
    menuId: any,
    categoryId: any,
    title: any,
    slug: any,
    description: any,
    rating: any,
    discountedPrice: any,
    basePrice: any,
    isVeg: any,
    isEgg: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/menu/update`;

    const formData = new FormData();
    formData.append('menu_id', menuId.toString());
    formData.append('rid', this.restaurantId.toString());
    formData.append('category_id', categoryId.toString());
    formData.append('title', title);
    formData.append('slug', slug);
    formData.append('description', description);
    formData.append('rating', rating.toString());
    formData.append('discounted_price', discountedPrice.toString());
    formData.append('base_price', basePrice.toString());
    formData.append('is_veg', isVeg.toString());
    formData.append('is_egg', isEgg.toString());
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  // ============================================
  // TESTIMONIALS APIs
  // ============================================

  /**
   * Create Testimonial
   */
  createTestimonial(
    name: any,
    location: any,
    description: any,
    rating: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/testimonial/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('name', name);
    formData.append('location', location);
    formData.append('description', description);
    formData.append('rating', rating.toString());
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Get List of Testimonials
   */
  getTestimonials(page: any = 1, search: any = ''): Observable<any> {
    const url = `${this.baseUrl}/admin/testimonial/list`;
    const body: any = {
      rid: this.restaurantId,
      page: page,
    };

    if (search && search.trim()) {
      body.search = search.trim();
    }

    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Update Testimonial
   */
  updateTestimonial(
    testimonialId: any,
    name: any,
    location: any,
    description: any,
    rating: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/testimonial/update`;

    const formData = new FormData();
    formData.append('testimonial_id', testimonialId.toString());
    formData.append('rid', this.restaurantId.toString());
    formData.append('name', name);
    formData.append('location', location);
    formData.append('description', description);
    formData.append('rating', rating.toString());
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  // ============================================
  // GALLERY APIs
  // ============================================

  /**
   * Create Gallery Item
   */
  createGallery(title: any, displayOrder: any, isActive: any, imageFile: any): Observable<any> {
    const url = `${this.baseUrl}/admin/gallery/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Get List of Gallery Items
   */
  getGallery(page: any = 1, search: any = ''): Observable<any> {
    const url = `${this.baseUrl}/admin/gallery/list`;
    const body: any = {
      rid: this.restaurantId,
      page: page,
    };

    if (search && search.trim()) {
      body.search = search.trim();
    }

    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Update Gallery Item
   */
  updateGallery(
    galleryId: any,
    title: any,
    displayOrder: any,
    isActive: any,
    imageFile: any,
  ): Observable<any> {
    const url = `${this.baseUrl}/admin/gallery/update`;

    const formData = new FormData();
    formData.append('gallery_id', galleryId.toString());
    formData.append('rid', this.restaurantId.toString());
    formData.append('title', title);
    formData.append('display_order', displayOrder.toString());
    formData.append('is_active', isActive.toString());

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.http.post<any>(url, formData);
  }

  // ============================================
  // ABOUT US APIs
  // ============================================

  /**
   * Get About Us / Settings Data by Restaurant ID
   * Uses the website API to get data by rid
   */
  getAboutSettings(): Observable<any> {
    const url = `${this.baseUrl}/website/rest/about`;
    const body = { rid: this.restaurantId };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Get About Us / Settings Data by About ID
   * Uses the admin API to get data by about_id
   */
  getAboutById(aboutId: number): Observable<any> {
    const url = `${this.baseUrl}/admin/about/get`;
    const body = { about_id: aboutId };
    return this.http.post<any>(url, body, this.httpOptions);
  }

  /**
   * Create About Us
   */
  createAbout(aboutData: any): Observable<any> {
    const url = `${this.baseUrl}/admin/about/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('restaurant_name', aboutData.restaurantName || '');
    formData.append('about_us_tagline', aboutData.aboutUsTagline || '');

    // Cooking section
    formData.append('cooking_title', aboutData.cookingTitle || '');
    formData.append('cooking_description', aboutData.cookingDescription || '');

    // Cooking features
    formData.append('cooking_feature1_title', aboutData.cookingFeature1Title || '');
    formData.append('cooking_feature1_desc', aboutData.cookingFeature1Desc || '');
    formData.append('cooking_feature2_title', aboutData.cookingFeature2Title || '');
    formData.append('cooking_feature2_desc', aboutData.cookingFeature2Desc || '');

    // Story section
    formData.append('story_tagline', aboutData.storyTagline || '');
    formData.append('story_desc', aboutData.storyDesc || '');

    // Vision section
    formData.append('vision_desc', aboutData.visionDesc || '');

    // Mission section
    formData.append('mission_title', aboutData.missionTitle || '');
    formData.append('mission_desc', aboutData.missionDesc || '');
    formData.append('mission_feature1_title', aboutData.missionFeature1Title || '');
    formData.append('mission_feature1_desc', aboutData.missionFeature1Desc || '');
    formData.append('mission_feature2_title', aboutData.missionFeature2Title || '');
    formData.append('mission_feature2_desc', aboutData.missionFeature2Desc || '');
    formData.append('mission_feature3_title', aboutData.missionFeature3Title || '');
    formData.append('mission_feature3_desc', aboutData.missionFeature3Desc || '');
    formData.append('mission_feature4_title', aboutData.missionFeature4Title || '');
    formData.append('mission_feature4_desc', aboutData.missionFeature4Desc || '');

    // Image files
    if (aboutData.aboutUsImage) formData.append('about_us_image', aboutData.aboutUsImage);
    if (aboutData.cookingImage) formData.append('cooking_image', aboutData.cookingImage);
    if (aboutData.cookingFeature1Image)
      formData.append('cooking_feature1_image', aboutData.cookingFeature1Image);
    if (aboutData.cookingFeature2Image)
      formData.append('cooking_feature2_image', aboutData.cookingFeature2Image);
    if (aboutData.storyImage) formData.append('story_image', aboutData.storyImage);
    if (aboutData.visionImage) formData.append('vision_image', aboutData.visionImage);
    if (aboutData.missionFeature1Image)
      formData.append('mission_feature1_image', aboutData.missionFeature1Image);
    if (aboutData.missionFeature2Image)
      formData.append('mission_feature2_image', aboutData.missionFeature2Image);
    if (aboutData.missionFeature3Image)
      formData.append('mission_feature3_image', aboutData.missionFeature3Image);
    if (aboutData.missionFeature4Image)
      formData.append('mission_feature4_image', aboutData.missionFeature4Image);

    return this.http.post<any>(url, formData);
  }

  /**
   * Update About Us - Sends ALL fields to prevent data loss
   * Both About and Settings share the same database record
   */
  updateAbout(aboutId: any, aboutData: any, existingData: any): Observable<any> {
    const url = `${this.baseUrl}/admin/about/update`;

    const formData = new FormData();
    formData.append('about_id', aboutId.toString());
    formData.append('rid', this.restaurantId.toString());

    // About Us fields - use new data if provided, otherwise keep existing
    formData.append(
      'restaurant_name',
      aboutData.restaurantName || existingData.restaurant_name || '',
    );
    formData.append(
      'about_us_tagline',
      aboutData.aboutUsTagline || existingData.about_us_tagline || '',
    );

    // Cooking section
    formData.append('cooking_title', aboutData.cookingTitle || existingData.cooking_title || '');
    formData.append(
      'cooking_description',
      aboutData.cookingDescription || existingData.cooking_description || '',
    );

    // Cooking features
    formData.append(
      'cooking_feature1_title',
      aboutData.cookingFeature1Title || existingData.cooking_feature1_title || '',
    );
    formData.append(
      'cooking_feature1_desc',
      aboutData.cookingFeature1Desc || existingData.cooking_feature1_desc || '',
    );
    formData.append(
      'cooking_feature2_title',
      aboutData.cookingFeature2Title || existingData.cooking_feature2_title || '',
    );
    formData.append(
      'cooking_feature2_desc',
      aboutData.cookingFeature2Desc || existingData.cooking_feature2_desc || '',
    );

    // Story section
    formData.append('story_tagline', aboutData.storyTagline || existingData.story_tagline || '');
    formData.append('story_desc', aboutData.storyDesc || existingData.story_desc || '');

    // Vision section
    formData.append('vision_desc', aboutData.visionDesc || existingData.vision_desc || '');

    // Mission section
    formData.append('mission_title', aboutData.missionTitle || existingData.mission_title || '');
    formData.append('mission_desc', aboutData.missionDesc || existingData.mission_desc || '');
    formData.append(
      'mission_feature1_title',
      aboutData.missionFeature1Title || existingData.mission_feature1_title || '',
    );
    formData.append(
      'mission_feature1_desc',
      aboutData.missionFeature1Desc || existingData.mission_feature1_desc || '',
    );
    formData.append(
      'mission_feature2_title',
      aboutData.missionFeature2Title || existingData.mission_feature2_title || '',
    );
    formData.append(
      'mission_feature2_desc',
      aboutData.missionFeature2Desc || existingData.mission_feature2_desc || '',
    );
    formData.append(
      'mission_feature3_title',
      aboutData.missionFeature3Title || existingData.mission_feature3_title || '',
    );
    formData.append(
      'mission_feature3_desc',
      aboutData.missionFeature3Desc || existingData.mission_feature3_desc || '',
    );
    formData.append(
      'mission_feature4_title',
      aboutData.missionFeature4Title || existingData.mission_feature4_title || '',
    );
    formData.append(
      'mission_feature4_desc',
      aboutData.missionFeature4Desc || existingData.mission_feature4_desc || '',
    );

    // Settings fields - preserve existing values
    formData.append('app_url', existingData.app_url || '');
    formData.append('website_url', existingData.website_url || '');
    formData.append('facebook_url', existingData.facebook_url || '');
    formData.append('instagram_url', existingData.instagram_url || '');
    formData.append('linkedin_url', existingData.linkedin_url || '');
    formData.append('youtube_url', existingData.youtube_url || '');
    formData.append('twitter_url', existingData.twitter_url || '');
    formData.append('opening_hours', existingData.opening_hours || '');
    formData.append('closing_hours', existingData.closing_hours || '');
    formData.append('working_days', existingData.working_days || '');
    formData.append('map_url', existingData.map_url || '');
    formData.append('houseno', existingData.houseno || '');
    formData.append('address', existingData.address || '');
    formData.append('city', existingData.city || '');
    formData.append('state', existingData.state || '');
    formData.append('latitude', existingData.latitude ? existingData.latitude.toString() : '');
    formData.append('longitude', existingData.longitude ? existingData.longitude.toString() : '');
    formData.append('pincode', existingData.pincode ? existingData.pincode.toString() : '');
    formData.append('phone', existingData.phone ? existingData.phone.toString() : '');
    formData.append('email', existingData.email || '');

    // Image files - only send new images
    if (aboutData.aboutUsImage) formData.append('about_us_image', aboutData.aboutUsImage);
    if (aboutData.cookingImage) formData.append('cooking_image', aboutData.cookingImage);
    if (aboutData.cookingFeature1Image)
      formData.append('cooking_feature1_image', aboutData.cookingFeature1Image);
    if (aboutData.cookingFeature2Image)
      formData.append('cooking_feature2_image', aboutData.cookingFeature2Image);
    if (aboutData.storyImage) formData.append('story_image', aboutData.storyImage);
    if (aboutData.visionImage) formData.append('vision_image', aboutData.visionImage);
    if (aboutData.missionFeature1Image)
      formData.append('mission_feature1_image', aboutData.missionFeature1Image);
    if (aboutData.missionFeature2Image)
      formData.append('mission_feature2_image', aboutData.missionFeature2Image);
    if (aboutData.missionFeature3Image)
      formData.append('mission_feature3_image', aboutData.missionFeature3Image);
    if (aboutData.missionFeature4Image)
      formData.append('mission_feature4_image', aboutData.missionFeature4Image);

    return this.http.post<any>(url, formData);
  }

  // ============================================
  // SETTINGS APIs
  // ============================================

  /**
   * Create Settings
   */
  createSettings(settingsData: any): Observable<any> {
    const url = `${this.baseUrl}/admin/about/create`;

    const formData = new FormData();
    formData.append('rid', this.restaurantId.toString());
    formData.append('restaurant_name', settingsData.restaurantName || '');
    formData.append('app_url', settingsData.appUrl || '');
    formData.append('website_url', settingsData.websiteUrl || '');
    formData.append('facebook_url', settingsData.facebookUrl || '');
    formData.append('instagram_url', settingsData.instagramUrl || '');
    formData.append('linkedin_url', settingsData.linkedinUrl || '');
    formData.append('youtube_url', settingsData.youtubeUrl || '');
    formData.append('twitter_url', settingsData.twitterUrl || '');
    if (settingsData.timings) {
      formData.append('timings', JSON.stringify(settingsData.timings));
    }
    formData.append('map_url', settingsData.mapUrl || '');
    formData.append('houseno', settingsData.houseNo || '');
    formData.append('address', settingsData.address || '');
    formData.append('city', settingsData.city || '');
    formData.append('state', settingsData.state || '');
    formData.append('latitude', settingsData.latitude || '');
    formData.append('longitude', settingsData.longitude || '');
    formData.append('pincode', settingsData.pincode || '');
    formData.append('phone', settingsData.phone || '');
    formData.append('email', settingsData.email || '');

    if (settingsData.restaurantLogo) {
      formData.append('restaurant_logo', settingsData.restaurantLogo);
    }

    return this.http.post<any>(url, formData);
  }

  /**
   * Update Settings - Sends ALL fields to prevent data loss
   * Both About and Settings share the same database record
   */
  updateSettings(aboutId: any, settingsData: any, existingData: any): Observable<any> {
    const url = `${this.baseUrl}/admin/about/update`;

    const formData = new FormData();
    formData.append('about_id', aboutId.toString());
    formData.append('rid', this.restaurantId.toString());

    // Settings fields - use new data if provided, otherwise keep existing
    formData.append(
      'restaurant_name',
      settingsData.restaurantName || existingData.restaurant_name || '',
    );
    formData.append('app_url', settingsData.appUrl || existingData.app_url || '');
    formData.append('website_url', settingsData.websiteUrl || existingData.website_url || '');
    formData.append('facebook_url', settingsData.facebookUrl || existingData.facebook_url || '');
    formData.append('instagram_url', settingsData.instagramUrl || existingData.instagram_url || '');
    formData.append('linkedin_url', settingsData.linkedinUrl || existingData.linkedin_url || '');
    formData.append('youtube_url', settingsData.youtubeUrl || existingData.youtube_url || '');
    formData.append('twitter_url', settingsData.twitterUrl || existingData.twitter_url || '');
    if (settingsData.timings) {
      formData.append('timings', JSON.stringify(settingsData.timings));
    } else if (existingData.timings) {
      formData.append('timings', JSON.stringify(existingData.timings));
    }
    formData.append('map_url', settingsData.mapUrl || existingData.map_url || '');
    formData.append('houseno', settingsData.houseNo || existingData.houseno || '');
    formData.append('address', settingsData.address || existingData.address || '');
    formData.append('city', settingsData.city || existingData.city || '');
    formData.append('state', settingsData.state || existingData.state || '');
    formData.append(
      'latitude',
      settingsData.latitude || (existingData.latitude ? existingData.latitude.toString() : ''),
    );
    formData.append(
      'longitude',
      settingsData.longitude || (existingData.longitude ? existingData.longitude.toString() : ''),
    );
    formData.append(
      'pincode',
      settingsData.pincode || (existingData.pincode ? existingData.pincode.toString() : ''),
    );
    formData.append(
      'phone',
      settingsData.phone || (existingData.phone ? existingData.phone.toString() : ''),
    );
    formData.append('email', settingsData.email || existingData.email || '');

    // About Us fields - preserve existing values
    formData.append('about_us_tagline', existingData.about_us_tagline || '');
    formData.append('cooking_title', existingData.cooking_title || '');
    formData.append('cooking_description', existingData.cooking_description || '');
    formData.append('cooking_feature1_title', existingData.cooking_feature1_title || '');
    formData.append('cooking_feature1_desc', existingData.cooking_feature1_desc || '');
    formData.append('cooking_feature2_title', existingData.cooking_feature2_title || '');
    formData.append('cooking_feature2_desc', existingData.cooking_feature2_desc || '');
    formData.append('story_tagline', existingData.story_tagline || '');
    formData.append('story_desc', existingData.story_desc || '');
    formData.append('vision_desc', existingData.vision_desc || '');
    formData.append('mission_title', existingData.mission_title || '');
    formData.append('mission_desc', existingData.mission_desc || '');
    formData.append('mission_feature1_title', existingData.mission_feature1_title || '');
    formData.append('mission_feature1_desc', existingData.mission_feature1_desc || '');
    formData.append('mission_feature2_title', existingData.mission_feature2_title || '');
    formData.append('mission_feature2_desc', existingData.mission_feature2_desc || '');
    formData.append('mission_feature3_title', existingData.mission_feature3_title || '');
    formData.append('mission_feature3_desc', existingData.mission_feature3_desc || '');
    formData.append('mission_feature4_title', existingData.mission_feature4_title || '');
    formData.append('mission_feature4_desc', existingData.mission_feature4_desc || '');

    if (settingsData.restaurantLogo) {
      formData.append('restaurant_logo', settingsData.restaurantLogo);
    }

    return this.http.post<any>(url, formData);
  }
}

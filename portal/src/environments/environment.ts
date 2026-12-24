// Environment configuration for development/staging
export const environment = {
  production: false,

  // ============================================
  // SWITCH BETWEEN STAGING AND LIVE BY COMMENTING/UNCOMMENTING
  // ============================================

  // STAGING API URL (uncomment for staging)
  apiBaseUrl: 'https://webapi.waayu.app/api/v1',

  // LIVE API URL (uncomment for production)
  // apiBaseUrl: 'https://liveapi.waayu.app/api/v1',

  // ============================================

  // Default Restaurant ID
  restaurantId: 3,
};

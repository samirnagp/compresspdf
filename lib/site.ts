export const SITE_NAME = 'EasyPDF';
export const SITE_URL = 'https://www.easypdf.website';
// Replace these placeholders with the actual publisher/operator details before applying for AdSense.
export const OPERATOR_NAME = '[Your legal name or company name]';
export const OPERATOR_ADDRESS = '[Your postal address, city, country]';
export const CONTACT_EMAIL = 'easypdf.website@outlook.com';
export const LAST_UPDATED = 'November 29, 2026';

// Configure only after AdSense approval and installation/testing of a Google-certified CMP.
// NEXT_PUBLIC_ADSENSE_CLIENT: ca-pub-XXXXXXXXXXXXXXXX
// NEXT_PUBLIC_ADSENSE_SLOT: numeric ad-unit ID (optional).
// NEXT_PUBLIC_ADSENSE_CONSENT_READY: set to "true" only after the CMP is configured and verified.
// All three conditions must be satisfied before advertising code is loaded.
export const ADSENSE_CLIENT: string = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? '';
export const ADSENSE_SLOT: string = process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? '';
export const ADSENSE_ENABLED =
  Boolean(ADSENSE_CLIENT) && process.env.NEXT_PUBLIC_ADSENSE_CONSENT_READY === 'true';

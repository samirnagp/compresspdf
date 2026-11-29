export const SITE_NAME = 'EasyPDF';
export const SITE_URL = 'https://www.easypdf.website';
// Replace these placeholders with the actual publisher/operator details before applying for AdSense.
export const OPERATOR_NAME = '[Your legal name or company name]';
export const OPERATOR_ADDRESS = '[Your postal address, city, country]';
export const CONTACT_EMAIL = 'easypdf.website@outlook.com';
export const LAST_UPDATED = 'November 29, 2026';

// Set these in the Render build environment only after AdSense approves the site.
// NEXT_PUBLIC_ADSENSE_CLIENT: ca-pub-XXXXXXXXXXXXXXXX
// NEXT_PUBLIC_ADSENSE_SLOT: numeric ad-unit ID (optional; leave unset for Auto ads).
// Empty values keep all AdSense scripts and ad placements disabled.
export const ADSENSE_CLIENT: string = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? '';
export const ADSENSE_SLOT: string = process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? '';

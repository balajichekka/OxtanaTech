export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: 'Available' | 'Coming Soon';
  pagePath: string;
  privacyPath?: string;
  storeUrl?: string;
  storeLabel?: string;
  highlights: string[];
}

export const products: Product[] = [
  {
    id: 'oxtana-access-check',
    name: 'Oxtana Access Check',
    tagline: 'Read-only Salesforce permission inspection in Chrome’s side panel.',
    description:
      'Built for Salesforce admins and developers to inspect users, profiles, permission sets, permission set groups, object and field permissions, public groups, and record sharing directly from the org already open in your browser.',
    category: 'Chrome Extension · Salesforce',
    status: 'Available',
    pagePath: '/access-check/',
    privacyPath: '/access-check/privacy/',
    storeUrl:
      'https://chromewebstore.google.com/detail/oxtana-access-check/nhddgdppidgmpmpamdjohhhbefaacnkm',
    storeLabel: 'Add to Chrome',
    highlights: [
      '100% read-only requests',
      'Direct browser-to-Salesforce (no server)',
      'Zero analytics or tracking',
    ],
  },
];

export const SITE_NAME = 'stroke.fm';
export const SITE_TITLE = 'stroke.fm — OpenNeuro fMRI foundation model';
export const SITE_URL = 'https://hieudoanm.github.io/stroke.fm/';
export const BASE_PATH =
  process.env.NODE_ENV === 'production' ? '/stroke.fm' : '';
export const GITHUB_URL = 'https://github.com/hieudoanm/stroke.fm';

export const SITE_DESCRIPTION =
  'stroke.fm catalogues public OpenNeuro fMRI datasets, orchestrates fMRIPrep fsLR CIFTI preprocessing and masked foundation-model training on GitHub Actions, validates participant-disjoint stroke cohorts, and publishes verified model artifacts.';

export const OG_IMAGE = {
  url: `${SITE_URL}og.png`,
  width: 1200,
  height: 630,
  alt: 'stroke.fm — OpenNeuro fMRI foundation model social card',
};

export const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}#software`,
      name: SITE_NAME,
      applicationCategory: 'ScientificApplication',
      operatingSystem: 'Any',
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      codeRepository: GITHUB_URL,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

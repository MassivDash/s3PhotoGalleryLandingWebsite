// Central Android/Apple content config.
// Update `apple.storeUrl` once the App Store listing is live to flip the CTA
// buttons site-wide from "Coming Soon" to a real link.

export interface GalleryImage {
  alt: string;
  light?: string;
  dark?: string;
  placeholder?: boolean;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  badge?: string;
  description?: string;
  src: string;
  webmSrc?: string;
  placeholder?: boolean;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface PlatformConfig {
  id: 'android' | 'apple';
  label: string;
  path: string;
  otherId: 'android' | 'apple';
  otherLabel: string;
  otherPath: string;

  storeName: string;
  storeUrl: string | null;
  storeCtaLabel: string;
  storeShortLabel: string;
  comingSoon: boolean;

  heroBadge: string;
  heroImage: { light: string; dark: string; alt: string; placeholder: boolean };
  heroPriceStat: string;

  galleryIntro: string;
  galleryVideo: GalleryVideoItem;
  galleryVideos: GalleryVideoItem[];
  galleryImages: GalleryImage[];

  featuresIntro: string;
  features: FeatureItem[];

  clientDescriptor: string;
  secureStorageWording: string;

  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

const sharedFeatureUniversalCompat: FeatureItem = {
  icon: '🌐',
  title: 'Universal Compatibility',
  description:
    'Connects right out-of-the-box to AWS S3, with custom endpoints for Backblaze B2, self-hosted MinIO, Cloudflare R2, and any S3-compatible provider — your bucket, your rules, no lock-in.',
};

const sharedFeatureFileManagement: FeatureItem = {
  icon: '📁',
  title: 'Complete File Management',
  description:
    'Browse folders, upload multiple files simultaneously, create directories, and delete items with ease. Full control of your cloud storage.',
};

const sharedFeatureFiltering: FeatureItem = {
  icon: '🔍',
  title: 'Advanced Filtering & Search',
  description:
    'Sort by date, name, or size. Filter by target bucket, specific folders, and even specific years using a smooth, intuitive bottom-sheet UI.',
};

export const platforms: Record<'android' | 'apple', PlatformConfig> = {
  android: {
    id: 'android',
    label: 'Android',
    path: '/',
    otherId: 'apple',
    otherLabel: 'Apple',
    otherPath: '/apple',

    storeName: 'Google Play',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.spaceghost.s3manager&pcampaignid=web_share',
    storeCtaLabel: 'Get it on Google Play',
    storeShortLabel: 'Google Play',
    comingSoon: false,

    heroBadge: '✦ Android App',
    heroImage: { light: '/lightModeApp.png', dark: '/darkModeApp.png', alt: 'S3 Manager Android App Screenshot', placeholder: false },
    heroPriceStat: '$5',

    galleryIntro: 'A beautiful, native Android experience. Seamlessly switching between gorgeous dark and light modes based on your device settings.',
    galleryVideo: { id: 'app-overview', title: 'App Overview', src: '/video/appVideo_opt.mp4', placeholder: false },
    galleryVideos: [
      {
        id: 'app-overview',
        title: 'App Overview',
        badge: 'Full Walkthrough',
        description: 'Explore high-speed grid navigation, ExoPlayer video viewing, and multi-bucket management.',
        src: '/video/appVideo_opt.mp4',
        placeholder: false,
      },
      {
        id: 'foreground-upload',
        title: 'Foreground Service Uploads',
        badge: 'Background Resilience',
        description: 'Watch uninterrupted multi-file uploads powered by Android Foreground Service with live notification progress.',
        src: '/video/uploadAndroid_opt.mp4',
        webmSrc: '/video/uploadAndroid.webm',
        placeholder: false,
      },
    ],
    galleryImages: [
      { dark: '/gallery/gridView_dark.png', light: '/gallery/gridView_light.png', alt: 'Grid View' },
      { dark: '/gallery/groupByFolder_dark.png', light: '/gallery/groupByFolder_light.png', alt: 'Group By Folder' },
      { dark: '/gallery/mainMenu_dark.png', light: '/gallery/mainMenu_light.png', alt: 'Main Menu' },
      { dark: '/gallery/oneColunm_dark.png', light: '/gallery/oneColumn_light.png', alt: 'One Column View' },
      { dark: '/gallery/sort_dark.png', light: '/gallery/sort_light.png', alt: 'Sort Options' },
      { dark: '/gallery/videoPlayer_dark.png', light: '/gallery/videoPlayer_light.png', alt: 'Video Player' },
      { dark: '/gallery/videoView_dark.png', light: '/gallery/videoView_light.png', alt: 'Video View' },
      { dark: '/gallery/folderOptions_dark.png', light: '/gallery/folderOptions_light.png', alt: 'Folder Options' },
      { dark: '/gallery/folderView_dark.png', light: '/gallery/folderView_dark.png', alt: 'Folder View' },
    ],

    featuresIntro: "Seven pillars that make S3 Manager the most capable, secure, and beautiful cloud storage client on Android.",
    features: [
      sharedFeatureUniversalCompat,
      {
        icon: '⚡',
        title: 'Foreground Service Uploads',
        description:
          'Upload large photo collections and heavy video files without interruption. Android foreground service keeps uploads active in the background with live notification progress.',
      },
      {
        icon: '🔒',
        title: 'Privacy Focused & Secure',
        description:
          'Zero intermediate servers. The app talks directly to your storage provider using the official AWS Kotlin SDK — the same class of tooling behind enterprise-grade systems. Your credentials never leave your device.',
      },
      {
        icon: '🖼️',
        title: 'Media First Experience',
        description:
          'Built for your memories. High-performance photo zooming, native video playback with ExoPlayer, and EXIF orientation support — all smoothly paginated.',
      },
      sharedFeatureFileManagement,
      sharedFeatureFiltering,
      {
        icon: '✨',
        title: 'Premium Design Ecosystem',
        description:
          'Built entirely with Jetpack Compose. Enjoy dynamic colors, glassmorphic UI elements, smooth transitions, and a flawless dark mode from day one.',
      },
    ],

    clientDescriptor: 'Android',
    secureStorageWording: "Android's secure storage",

    metaTitle: 'S3 Photo&Video Gallery Manager – Your Data, Managed Beautifully',
    metaDescription:
      'A fast, secure, and modern Android client for AWS S3 and S3-compatible cloud storage. All processing happens locally on your device.',
    metaKeywords: 'S3 Photo Video Gallery Manager, Android, AWS S3, Backblaze B2, MinIO, Cloudflare R2, cloud storage, file manager, photo gallery',
  },

  apple: {
    id: 'apple',
    label: 'Apple',
    path: '/apple',
    otherId: 'android',
    otherLabel: 'Android',
    otherPath: '/',

    storeName: 'App Store',
    storeUrl: 'https://apps.apple.com/pl/app/s3-photo-video-gallery/id6799910097',
    storeCtaLabel: 'Download on the App Store',
    storeShortLabel: 'App Store',
    comingSoon: false,

    heroBadge: '✦ Apple App',
    heroImage: { light: '/appleLightModeApp.png', dark: '/appleDarkModeApp.png', alt: 'S3 Manager iOS App Screenshot', placeholder: true },
    heroPriceStat: '$5',

    galleryIntro: 'A beautiful, native Swift experience for iPhone and iPad. Seamlessly switching between gorgeous dark and light modes based on your device settings.',
    galleryVideo: { id: 'app-overview', title: 'App Overview', src: '/video/appVideo_apple_opt.mp4', placeholder: true },
    galleryVideos: [
      {
        id: 'app-overview',
        title: 'App Overview',
        badge: 'Full Walkthrough',
        description: 'Native Swift media browsing demo.',
        src: '/video/appVideo_apple_opt.mp4',
        placeholder: true,
      },
    ],
    galleryImages: [
      { alt: 'Grid View', placeholder: true },
      { alt: 'Group By Folder', placeholder: true },
      { alt: 'Main Menu', placeholder: true },
      { alt: 'One Column View', placeholder: true },
      { alt: 'Sort Options', placeholder: true },
      { alt: 'Video Player', placeholder: true },
      { alt: 'Video View', placeholder: true },
      { alt: 'Folder Options', placeholder: true },
      { alt: 'Folder View', placeholder: true },
    ],

    featuresIntro: "Six pillars that make S3 Manager the most capable, secure, and beautiful cloud storage client on iPhone and iPad.",
    features: [
      sharedFeatureUniversalCompat,
      {
        icon: '🔒',
        title: 'Privacy Focused & Secure',
        description:
          'Zero intermediate servers. The app talks directly to your storage provider — the same privacy model as our Android app. Your credentials never leave your device.',
      },
      {
        icon: '🖼️',
        title: 'Media First Experience',
        description:
          'Built natively in Swift for a fluid, responsive feel. High-performance photo zooming, native video playback, and EXIF orientation support — all smoothly paginated.',
      },
      sharedFeatureFileManagement,
      sharedFeatureFiltering,
      {
        icon: '✨',
        title: 'Premium Design Ecosystem',
        description:
          'Built entirely in native Swift. A clean, fluid interface tailored to iPhone and iPad, with full dark mode support from day one.',
      },
    ],

    clientDescriptor: 'Apple',
    secureStorageWording: "Apple's Keychain",

    metaTitle: 'S3 Photo&Video Gallery Manager for iPhone & iPad – Coming Soon',
    metaDescription:
      'A fast, secure, and modern native Swift client for AWS S3 and S3-compatible cloud storage, coming soon to iPhone and iPad. All processing happens locally on your device.',
    metaKeywords: 'S3 Photo Video Gallery Manager, iOS, iPhone, iPad, Swift, AWS S3, Backblaze B2, MinIO, Cloudflare R2, cloud storage, file manager, photo gallery',
  },
};

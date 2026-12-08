export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface AppLegalEntry {
  slug: "bricks-breaker" | "craggy-games" | "orbit-music";
  appName: string;
  packageId: string;
  effectiveDate: string;
  contactEmail: string;
  privacyIntro: string;
  privacySections: LegalSection[];
  termsSections: LegalSection[];
  deleteAccount?: {
    summary: string;
    whatIsDeleted: string[];
    whatStaysOnDevice: string[];
    inAppSteps: string[];
    emailInstructions: string;
  };
}

export const LEGAL_APPS: Record<string, AppLegalEntry> = {
  "bricks-breaker": {
    slug: "bricks-breaker",
    appName: "Bricks Breaker",
    packageId: "com.rkdevstudios.bricksbreaker",
    effectiveDate: "December 2026",
    contactEmail: "rkdevstudios.apps@gmail.com",
    privacyIntro:
      "Welcome to Bricks Breaker by RK Dev Studios. This Privacy Policy explains how information is handled when you use our mobile game.",
    privacySections: [
      {
        heading: "1. Information Collection and Use",
        paragraphs: [
          "Bricks Breaker is designed to work as an offline-capable brick-breaking game. Basic game data such as your current level progress, scores, settings, and local custom level drafts are stored on your device.",
          "If you choose to sign in with Google to use optional Community Levels, Firebase Authentication and Cloud Firestore process your public creator display name, published levels, likes, play counts, and moderation reports.",
        ],
      },
      {
        heading: "2. Advertising (Google AdMob & Advertising ID)",
        paragraphs: [
          "Bricks Breaker uses Google AdMob to display interstitial and rewarded advertisements, along with Google's User Messaging Platform (UMP) for consent choices where required.",
          "Through AdMob, Google and its advertising partners may automatically process certain information to serve personalized or non-personalized ads:",
        ],
        bullets: [
          "Device identifiers (such as Google Advertising ID / AD_ID)",
          "Device type, operating system version, and language settings",
          "Approximate location (derived from IP address)",
          "App usage, ad impressions, clicks, and diagnostic telemetry",
        ],
      },
      {
        heading: "3. Managing Ad Privacy Choices",
        paragraphs: [
          "You can manage or withdraw consent anytime inside Bricks Breaker under Settings → Privacy & Data → Privacy Options (where required by region), opt out of personalized ads in Google Ads Settings (https://adssettings.google.com/), or reset your Advertising ID in your Android device settings.",
          "For more details on how Google handles data, review Google's Privacy Policy (https://policies.google.com/privacy) and Google AdMob policies (https://support.google.com/admob/answer/6128543).",
        ],
      },
      {
        heading: "4. Third-Party Services",
        paragraphs: [
          "Bricks Breaker uses Google AdMob for advertising and Firebase services (Authentication, Cloud Firestore, App Check) for optional Community Levels.",
        ],
      },
      {
        heading: "5. Children's Privacy",
        paragraphs: [
          "Bricks Breaker is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the Community feature, please contact us so we can remove it.",
        ],
      },
      {
        heading: "6. Data Security & Account Deletion",
        paragraphs: [
          "We use HTTPS/TLS encryption and authenticated access controls for optional Community data. You can permanently delete your Community account directly inside the app or follow our account deletion instructions at https://rkdevstudios.com/legal/bricks-breaker/delete-account.",
        ],
      },
    ],
    termsSections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By downloading or playing Bricks Breaker (com.rkdevstudios.bricksbreaker) published by RK Dev Studios, you agree to these Terms of Service.",
        ],
      },
      {
        heading: "2. Community Levels & User Content",
        paragraphs: [
          "If you publish custom levels to Community, you agree to submit respectful, playable level designs. RK Dev Studios reserves the right to moderate, reject, or remove reported levels that violate community standards.",
        ],
      },
      {
        heading: "3. Advertising & Availability",
        paragraphs: [
          "Bricks Breaker is provided free with Google AdMob interstitial and rewarded ads. RK Dev Studios may update gameplay features or community services without prior notice.",
        ],
      },
    ],
    deleteAccount: {
      summary:
        "You can permanently delete your Bricks Breaker Community account and associated cloud records either directly in the app or by emailing support.",
      whatIsDeleted: [
        "Published Community levels",
        "Community profile and creator display name",
        "Likes, Community play history, and reports",
      ],
      whatStaysOnDevice: [
        "Your offline campaign progress and high scores",
        "Your local unpublished custom level drafts",
      ],
      inAppSteps: [
        "Open Bricks Breaker on your Android device.",
        "Open Community (or Settings → Delete Account Help) and open your Community Account screen.",
        "Tap Delete Account, confirm, and complete Google re-authentication when prompted.",
      ],
      emailInstructions:
        "If you no longer have access to the app, email rkdevstudios.apps@gmail.com from your Google account email with the subject 'Delete Bricks Breaker Account'. Cloud records are purged within 7 business days.",
    },
  },
  "craggy-games": {
    slug: "craggy-games",
    appName: "Craggy Games",
    packageId: "com.rkdevstudios.craggygames",
    effectiveDate: "December 2026",
    contactEmail: "rkdevstudios.apps@gmail.com",
    privacyIntro:
      "Craggy Games by RK Dev Studios is a casual HTML5 mini-games discovery app. This Privacy Policy explains how local data, advertising, and embedded third-party games are handled.",
    privacySections: [
      {
        heading: "1. Information Stored On-Device",
        paragraphs: [
          "Craggy Games does not require an account and does not collect your name, email address, phone number, contacts, photos, or precise GPS location.",
          "Your favorites, recently played history, and normalized game catalog cache are stored locally on your device.",
        ],
      },
      {
        heading: "2. Advertising (Google AdMob & UMP Consent)",
        paragraphs: [
          "Craggy Games uses Google Mobile Ads (AdMob) to display banner and interstitial ads, and Google's User Messaging Platform (UMP) to gather consent where required. When ads are enabled, Google may process:",
        ],
        bullets: [
          "Device or other identifiers (Advertising ID / AD_ID)",
          "Approximate location (IP-derived)",
          "App and ad interactions (views, clicks, conversions)",
          "SDK crash and security diagnostics",
        ],
      },
      {
        heading: "3. Managing Privacy Choices",
        paragraphs: [
          "You can review or change your advertising consent anytime inside Craggy Games via Settings → Privacy → Privacy Choices, or reset/limit your Advertising ID in Android device settings.",
          "See Google's Privacy Policy (https://policies.google.com/privacy) and Google AdMob policies (https://support.google.com/admob/answer/6128543).",
        ],
      },
      {
        heading: "4. Third-Party Embedded HTML5 Games",
        paragraphs: [
          "When you launch a game inside Craggy Games, the game loads inside a WebView from external partner hosts (such as CrazyGames and GameMonetize). Those third-party game hosts operate under their own privacy policies and may use cookies or browser local storage within the WebView.",
        ],
      },
      {
        heading: "5. Children's Privacy",
        paragraphs: [
          "Craggy Games is intended for general audiences and is not enrolled in Google Play's Families program. We do not knowingly collect personal information from children under 13.",
        ],
      },
    ],
    termsSections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By using Craggy Games (com.rkdevstudios.craggygames) published by RK Dev Studios, you agree to these Terms of Service.",
        ],
      },
      {
        heading: "2. Third-Party HTML5 Game Content",
        paragraphs: [
          "Games playable through Craggy Games are hosted by third-party casual game providers. Availability and individual game features remain subject to each provider's terms.",
        ],
      },
      {
        heading: "3. Limitation of Liability",
        paragraphs: [
          "Craggy Games is provided 'as is' without warranties of uninterrupted availability of external game feeds or third-party hosts.",
        ],
      },
    ],
  },
  "orbit-music": {
    slug: "orbit-music",
    appName: "Orbit Music",
    packageId: "com.pralayakaveri.orbitmusic",
    effectiveDate: "December 2026",
    contactEmail: "rkdevstudios.apps@gmail.com",
    privacyIntro:
      "Orbit Music (OrbitMusic) by RK Dev Studios is built with a Privacy by Design approach. Your music library, playlists, and lyrics stay on your device.",
    privacySections: [
      {
        heading: "1. Information We Collect",
        paragraphs: [
          "Orbit Music does not directly collect, store, or upload your account information, music files, playlists, or lyrics. All indexing and search operations happen locally on your device.",
          "When banner ads are enabled, Google Mobile Ads (AdMob) may process advertising identifiers (AD_ID), approximate location, device/app information, and ad interactions for ad delivery, measurement, personalization, and fraud prevention.",
        ],
      },
      {
        heading: "2. Permission Usage",
        paragraphs: ["Orbit Music requests only permissions required for local playback and visuals:"],
        bullets: [
          "Storage / Media Library Access: Used strictly to scan, index, and play audio files and album artwork stored on your device.",
          "Audio Recording (RECORD_AUDIO): Used exclusively for the real-time music visualizer in volatile memory. Orbit Music never records, saves, or uploads any audio.",
        ],
      },
      {
        heading: "3. Advertising & UMP Consent",
        paragraphs: [
          "Consent choices are managed through Google's User Messaging Platform (UMP) where required, and you can manage available advertising privacy choices from Orbit Music's Settings screen.",
          "For more information, see Google's Privacy & Terms (https://policies.google.com/privacy) and Google AdMob policies (https://support.google.com/admob/answer/6128543).",
        ],
      },
      {
        heading: "4. Data Security",
        paragraphs: [
          "Because your music library, playlists, and imported lyrics are stored locally on your device, you retain full control over your files.",
        ],
      },
    ],
    termsSections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By installing or using Orbit Music (com.pralayakaveri.orbitmusic) published by RK Dev Studios, you agree to these Terms of Service.",
        ],
      },
      {
        heading: "2. User Audio Content",
        paragraphs: [
          "Orbit Music is a local media player utility. Users are responsible for ensuring they have rights to play any local audio files or lyrics stored on their device.",
        ],
      },
    ],
  },
};

export const LEGAL_SLUGS = Object.keys(LEGAL_APPS) as Array<
  keyof typeof LEGAL_APPS
>;

export function getLegalApp(slug: string): AppLegalEntry | undefined {
  return LEGAL_APPS[slug];
}

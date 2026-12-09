export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface AppLegalEntry {
  slug: "bricks-breaker" | "craggy-games" | "medisave" | "orbit-music";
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
  medisave: {
    slug: "medisave",
    appName: "MediSave",
    packageId: "com.rkdevstudios.medisave",
    effectiveDate: "December 2026",
    contactEmail: "rkdevstudios.apps@gmail.com",
    privacyIntro:
      "At MediSave by RK Dev Studios, we prioritize the privacy and security of your personal health data. MediSave operates on an offline-first architecture: your medication names, dosages, and compliance logs are stored securely on your local device and transmitted to the cloud only when you sign in or explicitly enable caregiver coordination.",
    privacySections: [
      {
        heading: "1. Information We Collect",
        paragraphs: [
          "To provide medication reminders and optional family synchronization, MediSave collects and processes the following information:",
        ],
        bullets: [
          "Authentication Data: Your email address and credentials, authenticated via Firebase Authentication, to identify your active session.",
          "Local Medication Details: Medication names, dosages, reminder times, and adherence records (TAKEN, MISSED, PENDING) stored in a local Room SQLite database on your device.",
          "Caregiver Connections: User IDs and accepted connection statuses, used only if you explicitly opt in to sync adherence logs with family members or trusted caregivers.",
          "FCM Tokens: Firebase Cloud Messaging tokens used strictly to deliver push alerts for missed medication doses or connection invites.",
        ],
      },
      {
        heading: "2. Device-Level Permissions",
        paragraphs: [
          "To function reliably as a medication scheduling assistant and optional pharmacy locator, MediSave uses the following Android permissions:",
        ],
        bullets: [
          "Exact Alarm Permission (USE_EXACT_ALARM / SCHEDULE_EXACT_ALARM): Schedules precise medication reminders that trigger on time even during device standby/doze states.",
          "Notification Permission (POST_NOTIFICATIONS): Displays daily medication reminders, nudge follow-ups, and caregiver adherence alerts.",
          "Location Permission (ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION): Used only when viewing the nearby pharmacy map screen.",
        ],
      },
      {
        heading: "3. No Advertising & No Advertising ID",
        paragraphs: [
          "MediSave does not integrate Google AdMob or third-party ad networks and explicitly strips Android Advertising ID permissions (AD_ID and ACCESS_ADSERVICES_AD_ID) from its release manifest. No medical details are shared with advertisers or data brokers.",
        ],
      },
      {
        heading: "4. Secure Cloud Synchronization & Sharing",
        paragraphs: [
          "When caregiver connectivity is enabled, adherence logs sync over HTTPS to Firebase Firestore. Strict security rules ensure only accepted and authenticated family connections can read shared adherence updates.",
        ],
      },
      {
        heading: "5. Data Security, Control & Account Deletion",
        paragraphs: [
          "You retain ownership and control over your records. You can permanently delete your MediSave account and cloud data from inside the app or follow our account deletion instructions at https://rkdevstudios.com/legal/medisave/delete-account.",
          "For general product details or privacy inquiries, visit https://rkdevstudios.com or email rkdevstudios.apps@gmail.com.",
        ],
      },
    ],
    termsSections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By accessing or using MediSave (com.rkdevstudios.medisave) published by RK Dev Studios (https://rkdevstudios.com), you agree to comply with and be bound by these Terms of Service.",
        ],
      },
      {
        heading: "2. Critical Medical Disclaimer",
        paragraphs: [
          "MediSave is solely a scheduling aid and reminder assistant. It does not provide or replace medical advice, physician diagnostics, or prescription instructions. Always consult a qualified healthcare professional regarding dosage, timing, or medical changes.",
        ],
      },
      {
        heading: "3. Acceptable Use & Account Security",
        paragraphs: [
          "You agree to provide accurate registration details and keep your login credentials and connection codes confidential. Any activity performed under your account is your responsibility.",
        ],
      },
      {
        heading: "4. User Responsibilities & Reminders",
        paragraphs: [
          "While MediSave uses exact alarms and background synchronization to maximize reminder reliability, device conditions such as low battery, battery optimization, or restricted background processing can delay notifications. You agree to maintain secondary manual oversight for critical medications.",
        ],
      },
      {
        heading: "5. Caregiver Sync Opt-In",
        paragraphs: [
          "Connecting with caregivers is optional and under your direct control. Sharing and accepting connection codes authorizes designated family members or caregivers to receive adherence updates.",
        ],
      },
      {
        heading: "6. Limitation of Liability & Service Modifications",
        paragraphs: [
          "RK Dev Studios and MediSave are not liable for direct, indirect, incidental, or consequential damages resulting from skipped doses, missed reminder notifications, downtime, or caregiver sync delays. We may update or discontinue features for maintenance, compliance, or stability.",
        ],
      },
    ],
    deleteAccount: {
      summary:
        "You can permanently delete your MediSave account and associated health data directly inside the app or submit a deletion request by email.",
      whatIsDeleted: [
        "Your profile and email details from Firebase Authentication",
        "Your cloud user document, caregiver connections, and pending invitations in Firebase Firestore",
        "All synced medication reminders, custom slots, adherence logs, and historical records",
        "All local Room SQLite databases and preference caches on your device when deleted in-app",
      ],
      whatStaysOnDevice: [
        "None — RK Dev Studios does not retain any cloud health data, medication histories, or adherence logs after deletion completes (uninstalling the app also clears any remaining offline files if deletion is requested by email).",
      ],
      inAppSteps: [
        "Open MediSave on your Android device.",
        "Go to Settings / Account ('Danger Zone') in the app.",
        "Tap Delete Account and confirm permanent deletion to purge your Firebase Auth account, Firestore records, and local storage.",
      ],
      emailInstructions:
        "If you no longer have the app installed or cannot access your account, email rkdevstudios.apps@gmail.com from your registered email address with the subject 'Delete MediSave Account'. Requests are processed within 7 business days.",
    },
  },
};

export const LEGAL_SLUGS = Object.keys(LEGAL_APPS) as Array<
  keyof typeof LEGAL_APPS
>;

export function getLegalApp(slug: string): AppLegalEntry | undefined {
  return LEGAL_APPS[slug];
}

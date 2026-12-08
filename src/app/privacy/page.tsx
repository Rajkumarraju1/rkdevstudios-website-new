import type { Metadata } from "next";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | RK Dev Studios",
  description:
    "Official Privacy Policy for RK Dev Studios applications, covering data isolation, permissions, and Google AdMob advertising disclosures.",
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#09090b] text-zinc-350 min-h-screen py-24 px-6 flex flex-col items-center">
      <div className="w-full max-w-3xl space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 text-zinc-455 text-[10px] font-bold tracking-wider uppercase">
            <Shield className="w-3.5 h-3.5 text-zinc-400" />
            Privacy Standards
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-zinc-555">Last Updated: December 2026</p>
        </div>

        {/* Article Layout */}
        <article className="prose prose-zinc prose-invert max-w-none text-xs sm:text-sm text-zinc-400 space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-base font-bold text-white tracking-tight">
              1. Overview
            </h2>
            <p>
              RK Dev Studios develops secure software products for healthcare,
              music, productivity, and subscription management. Our applications
              are designed around privacy, reliability, and long-term user
              trust. This Privacy Policy details how we handle, persist, and
              protect your information across our digital software platforms,
              including <strong>MediSave</strong>, <strong>Orbit Music</strong>,
              and <strong>SubScan</strong>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white tracking-tight">
              2. Information We Collect
            </h2>
            <p>Depending on the product and services used, we may collect:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Account Information:</strong> Name, email address, and
                authentication details when users create or sign into an account.
              </li>
              <li>
                <strong>Device Information:</strong> Device model, operating
                system version, language preferences, and app version.
              </li>
              <li>
                <strong>Application Preferences:</strong> Settings,
                personalization options, and locally stored preferences.
              </li>
              <li>
                <strong>Diagnostic Information:</strong> Crash reports and
                technical logs used to improve stability and performance.
              </li>
              <li>
                <strong>Product-Specific Data:</strong> Information required to
                provide application functionality, such as medication schedules,
                music library preferences, or subscription tracking data.
              </li>
            </ul>
          </section>

          <section className="space-y-4 border-l border-zinc-800 pl-4 ml-1">
            <h2 className="text-base font-bold text-white tracking-tight uppercase tracking-wider text-[11px] text-zinc-400">
              3. Product Specific Details
            </h2>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                MediSave (In Development)
              </h3>
              <p>
                The MediSave application helps users track medication schedules
                and log adherence statuses. To comply with healthcare
                classification standards, we enforce the following rules:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Offline-First Room Vaults:</strong> All personal
                  medication descriptions, times, dosages, and compliance
                  statuses are stored exclusively on your device inside an
                  Android Room Database.
                </li>
                <li>
                  <strong>Caregiver Connections (Optional):</strong> If you
                  choose to invite a caregiver, your Taken or Missed check-in
                  logs synchronize with Firebase Cloud Firestore using secure
                  TLS encryption.
                </li>
                <li>
                  <strong>No Medical Diagnostics:</strong> The app acts purely
                  as a schedule organizer. We do not provide clinical
                  diagnostics, medical advice, or treatment decisions.
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Orbit Music (Live on Google Play Store)
              </h3>
              <p>
                Orbit Music is built to scan, index, and play your local music
                files. Data processing adheres strictly to the following
                parameters:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Local Cache:</strong> Playlists, favorites, playback
                  preferences, recently played items, and cached music metadata
                  are stored locally on the user&apos;s device.
                </li>
                <li>
                  <strong>Audio Frequency Processing (RECORD_AUDIO):</strong>{" "}
                  Used exclusively for the real-time music visualizer in
                  volatile memory on-device; Orbit Music does not record, save,
                  or upload any audio.
                </li>
                <li>
                  <strong>Storage Access (Media Library):</strong> Used strictly
                  to scan, index, and play your local music files.
                </li>
                <li>
                  <strong>Advertising:</strong> Banner advertisements are served
                  via Google Mobile Ads (AdMob) with consent controls handled
                  through Google&apos;s User Messaging Platform (UMP).
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                SubScan (Beta Testing)
              </h3>
              <p>
                SubScan helps users monitor recurring subscriptions and digital
                service expenses.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>SMS Message Scanning:</strong> The App reads financial
                  SMS messages locally on the user&apos;s device to detect
                  recurring subscription payments.
                </li>
                <li>
                  <strong>Local Analysis:</strong> All analysis of your SMS
                  messages and financial data happens locally on your device.
                </li>
                <li>
                  <strong>Data Sharing:</strong> Financial information is never
                  sold to advertisers, marketing platforms, or unrelated third
                  parties.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white tracking-tight">
              4. Security
            </h2>
            <p>
              RK Dev Studios uses industry-standard security practices to protect
              user information, including HTTPS/TLS encrypted communication,
              authenticated cloud access rules, and Android local storage
              sandboxing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white tracking-tight">
              5. Advertising, Google AdMob &amp; Advertising ID (AD_ID)
            </h2>
            <p>
              Where an RK Dev Studios application displays advertising (such as{" "}
              <strong>Orbit Music</strong> and other ad-supported consumer
              apps), we use <strong>Google Mobile Ads (AdMob)</strong> and
              Google&apos;s <strong>User Messaging Platform (UMP)</strong> to
              collect consent choices where required.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Google and its advertising partners may process Advertising ID (
                <code>AD_ID</code>), device identifiers, approximate location
                derived from IP address, and ad interaction/diagnostic telemetry
                in accordance with{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  Google&apos;s Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://support.google.com/admob/answer/6128543"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  Google AdMob policies
                </a>
                .
              </li>
              <li>
                You can update ad consent choices in-app via Privacy Options /
                Settings, reset your Advertising ID in Android settings, or opt
                out at{" "}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  Google Ads Settings
                </a>
                .
              </li>
              <li>
                <strong>MediSave</strong> does not integrate AdMob or Advertising
                ID tracking.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white tracking-tight">
              6. Account Deletion Rights
            </h2>
            <p>
              You have the right to request deletion of all account credentials
              and remote caregiver logs at any time. Submit your request to{" "}
              <a
                href="mailto:rkdevstudios.apps@gmail.com"
                className="text-blue-400 hover:underline"
              >
                rkdevstudios.apps@gmail.com
              </a>
              , and we will purge your remote records within 7 business days.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-white tracking-tight">
              7. Contact Us
            </h2>
            <p>
              If you have questions regarding this Privacy Policy, data handling
              practices, or account deletion requests, please contact us:
            </p>
            <div className="p-5 rounded-xl border border-[#1f1f27] bg-[#101014] space-y-2 text-xs text-zinc-400 leading-relaxed">
              <p className="font-bold text-white text-xs mb-1">
                RK Dev Studios
              </p>
              <p>Nellore, Andhra Pradesh – 524002</p>
              <p>India</p>
              <p className="pt-1">
                Email:{" "}
                <a
                  href="mailto:rkdevstudios.apps@gmail.com"
                  className="text-blue-400 hover:underline"
                >
                  rkdevstudios.apps@gmail.com
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://rkdevstudios.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  https://rkdevstudios.com
                </a>
              </p>
              <p>
                Support:{" "}
                <a
                  href="https://rkdevstudios.com/support"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  https://rkdevstudios.com/support
                </a>
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

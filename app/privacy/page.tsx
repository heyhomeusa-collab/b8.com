import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { STORE_CONFIG } from "@/lib/storeConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how HeyHome LLC handles information for Brain8 and how to request account or data deletion.",
  alternates: { canonical: "/privacy" },
};

const deletionEmail = `mailto:${STORE_CONFIG.supportEmail}?subject=Brain8%20Data%20Deletion`;

export default function Privacy() {
  return (
    <InfoPage title="Privacy Policy" intro={<>Effective <time dateTime="2026-11-28">November 28, 2026</time>. This policy covers the Brain8 app and this website, operated by HeyHome LLC.</>}>
      <section>
        <h2>Accounts and authentication</h2>
        <p>When you create an account or sign in, Brain8 may process information such as your email address and account identifier to authenticate you and link your progress to your account. If you contact support, we use your email address and the information you send to respond.</p>
      </section>
      <section>
        <h2>Gameplay and progress</h2>
        <p>Brain8 may save scores, completed games, preferences, and progress so you can resume play. When account sync is available, progress associated with your account can follow you across supported devices.</p>
      </section>
      <section>
        <h2>Analytics and diagnostics</h2>
        <p>Basic usage and technical information, such as app version, device type, feature usage, and error reports, may be processed to understand how Brain8 is used and diagnose reliability problems. Service providers may process information to support hosting, authentication, storage, or analytics.</p>
      </section>
      <section>
        <h2>Children’s privacy</h2>
        <p>Brain8 is intended for users aged 13 and older. A parent or guardian who believes a child under 13 provided personal information can contact us to request review and deletion.</p>
      </section>
      <section>
        <h2>Retention and deletion</h2>
        <p>To request deletion of your Brain8 account or personal data, email <a href={deletionEmail}>{STORE_CONFIG.supportEmail}</a> from the address associated with your account. Include your Brain8 account email and the scope of your request. We may verify ownership before acting. Some information may be retained where necessary for legal, security, or dispute-resolution purposes.</p>
      </section>
      <section>
        <h2>Questions and updates</h2>
        <p>Contact HeyHome LLC at <a href={`mailto:${STORE_CONFIG.supportEmail}`}>{STORE_CONFIG.supportEmail}</a> with privacy questions. Updates to this policy will appear on this page with a revised effective date.</p>
      </section>
    </InfoPage>
  );
}

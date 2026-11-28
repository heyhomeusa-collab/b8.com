import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for the Brain8 app and website operated by HeyHome LLC in Florida, USA.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <InfoPage title="Terms of Use" intro={<>Effective <time dateTime="2026-11-28">November 28, 2026</time>. These terms apply to the Brain8 app and website operated by HeyHome LLC in Florida, USA.</>}>
      <section>
        <h2>Using Brain8</h2>
        <p>By using Brain8, you agree to these terms. You must be at least 13 years old. If you are below the age of majority where you live, use Brain8 with permission from a parent or legal guardian. HeyHome LLC grants you a limited, nonexclusive license to use Brain8 for personal purposes, subject to these terms and applicable app store rules.</p>
      </section>
      <section>
        <h2>Accounts and fair play</h2>
        <p>Keep your account secure and provide accurate registration information. Use Brain8 lawfully and respect other players. Cheating, manipulating ranked results, disrupting the service, or accessing another player’s account without permission may lead to restrictions or suspension.</p>
      </section>
      <section>
        <h2>Ownership and availability</h2>
        <p>HeyHome LLC and its licensors retain their rights in Brain8, including its software, game content, and branding. Games and features may change over time. To the extent permitted by law, Brain8 is provided as available, without warranties of uninterrupted operation or accuracy of scores.</p>
      </section>
      <section>
        <h2>Privacy and support</h2>
        <p>See the <Link href="/privacy">Privacy Policy</Link> for information about data handling or visit <Link href="/support">Support</Link> to contact HeyHome LLC.</p>
      </section>
      <section>
        <h2>Governing law</h2>
        <p>Florida law governs these terms, subject to mandatory consumer protections that apply where you live.</p>
      </section>
    </InfoPage>
  );
}

import { PageHero } from "@/components/site/Cards";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | MedJourney",
  description:
    "How we collect, use and protect the information you share with us when you send an enquiry.",
  openGraph: {
    title: "Privacy Policy | MedJourney",
    description: "How we handle and protect enquiry information.",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy">
        How MedJourney collects, processes, and protects your personal and medical information.
      </PageHero>
      <div className="container-page max-w-3xl py-12 prose-med">
        <h2>What we collect</h2>
        <p>
          When you submit an enquiry we collect your name, country, email, optional phone/WhatsApp
          number, the treatment you are interested in, your message and your preferred contact
          method.
        </p>
        <h2>Medical reports and confidentiality</h2>
        <p>
          When you choose to share medical reports, discharge summaries, or diagnostic scans, they are
          handled with strict confidentiality and shared solely with certified hospital teams and
          physicians evaluating your case.
        </p>
        <h2>How we use it</h2>
        <p>
          Only to respond to your enquiry and coordinate with hospitals you agree to be introduced
          to. We do not sell your data.
        </p>
        <h2>Who can access it</h2>
        <p>
          Enquiry data is accessible only to authorised staff through a secured admin system. It is
          never displayed on public pages.
        </p>
        <h2>Your rights</h2>
        <p>
          You can ask us to access, correct or delete your information at any time using the contact
          details in the footer.
        </p>
      </div>
    </>
  );
}

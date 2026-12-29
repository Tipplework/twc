import { LegalPage } from "@/components/site/LegalPage";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path="/privacy-policy"
      heading="Privacy Policy"
      intro="Tipple Works Co. (“we”, “us”, or “our”) values your privacy. This Privacy Policy outlines how we collect, use, and protect your personal information when you interact with our website or services."
      items={[
        "What we collect: Contact details, browsing behavior, and submitted inquiries.",
        "How we use it: To respond to you, improve services, and provide relevant communication.",
        "Data Sharing: Only with trusted tools used to run our business (analytics, forms).",
        "Security: Your data is stored securely and used responsibly.",
        "Your Rights: You may request access or deletion of your personal info at any time.",
      ]}
      closing="For any queries, contact us at"
    />
  );
}

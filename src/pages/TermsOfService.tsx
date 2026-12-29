import { LegalPage } from "@/components/site/LegalPage";

export default function TermsOfService() {
  return (
    <LegalPage
      path="/terms-of-service"
      heading="Terms of Service"
      intro="By using our website or services, you agree to the following terms:"
      items={[
        "Content and visuals on this site are the property of Tipple Works Private Limited.",
        "Service engagements are governed by mutual agreements or project scopes.",
        "We are not liable for external links or third-party actions.",
        "We may change or update these terms at our discretion.",
      ]}
      closing="For any concerns, reach out to"
    />
  );
}

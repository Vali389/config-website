import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — ConfigUSA" },
      { name: "description", content: "The terms that govern your use of the ConfigUSA website and services." },
    ],
  }),
  component: () => (
    <LegalPage
      kind="Terms & Conditions"
      updated="November 2026"
      intro="Welcome to ConfigUSA. These Terms and Conditions govern your access to and use of our website, services, and any interactions you have with our recruitment and staffing solutions. By using our services, you agree to these Terms and Conditions."
      sections={SECTIONS}
    />
  ),
});

const SECTIONS: LegalSection[] = [
  {
    heading: "Use of Website",
    paras: [
      "By accessing or using our website or services, you confirm that you have read, understood, and agree to these Terms and Conditions. You must not use the site in any way that could harm, disable, or impair the functionality of the website or interfere with other users’ ability to access the site.",
    ],
    bullets: [
      "Submit your resume or job application.",
      "Engage with us for recruitment or staffing services.",
      "Communicate with us through email, phone, or online forms.",
      "Data shared with us by third-party services you use, such as LinkedIn or other recruitment platforms.",
    ],
  },
  {
    heading: "SMS Disclosure",
    paras: [
      "By providing your phone number, you agree to receive marketing and service-related text messages from ConfigUSA. These messages may include updates, alerts, offers, and other information related to our services. Message frequency may vary based on your engagement with us.",
    ],
  },
  {
    heading: "Intellectual Property",
    paras: [
      "All content on this Website, including text, graphics, logos, images, and software, is the property of ConfigUSA or its content suppliers and is protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works of any material found on this Website without prior written permission from us.",
    ],
  },
  {
    heading: "Disclaimers",
    paras: [
      "The information provided on this Website is intended for general informational purposes only. While ConfigUSA endeavors to ensure the content is accurate and up to date, we make no representations or warranties express or implied regarding the completeness, accuracy, reliability, suitability, or availability of the information, products, services, or related graphics presented on the Website.",
    ],
  },
  {
    heading: "Limitation of Liability",
    paras: [
      "To the fullest extent permitted by law, ConfigUSA shall not be liable for any loss or damage arising from your use of, or inability to use, this Website. This includes, but is not limited to, indirect, incidental, consequential, or special damages loss of data loss of profits or business interruption even if ConfigUSA has been advised of the possibility of such damages.",
    ],
  },
  {
    heading: "Links to Third-Party Websites",
    paras: [
      "This Website may contain links to external websites not operated by ConfigUSA. ConfigUSA does not have control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party sites or services. You are advised to review the terms and conditions and privacy policies of any third-party websites you choose to visit.",
    ],
  },
  {
    heading: "Changes to Terms",
    paras: [
      "ConfigUSA may update these Terms and Conditions at any time. Changes will be effective upon posting. Users are encouraged to review this document periodically.",
    ],
  },
];

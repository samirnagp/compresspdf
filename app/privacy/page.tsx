import type { Metadata } from 'next';
import { ADSENSE_ENABLED, CONTACT_EMAIL, LAST_UPDATED, OPERATOR_ADDRESS, OPERATOR_NAME } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="lead">Last updated: {LAST_UPDATED}. This policy explains how EasyPDF handles information when you use this website.</p>

      <h2>1. Who operates EasyPDF</h2>
      <p>EasyPDF is operated by {OPERATOR_NAME}, {OPERATOR_ADDRESS}. For privacy questions, contact <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Replace the operator placeholders above with the correct public business/contact details before applying for advertising approval.</p>

      <h2>2. Files you process</h2>
      <p>Where browser-based processing is available, your file is processed on your device and is not uploaded to our servers. If you choose the server-processing option, the file is sent to our hosting infrastructure to perform the operation you requested. The application uses temporary working files and attempts to remove them when processing finishes, including when processing fails. Do not upload documents unless you are comfortable sending them to the service for processing.</p>
      <p>We do not require an account. We do not use the contents of uploaded files for advertising or AI model training.</p>

      <h2>3. Technical information and messages</h2>
      <p>Our website and hosting infrastructure may process technical request information, such as IP address, browser and device details, requested pages or API routes, timestamps, and error information. This information helps operate the service, prevent abuse, troubleshoot errors, and protect availability. Hosting-provider logs and their retention are subject to the provider's own settings and policies.</p>
      <p>If you email us, we receive the email address and information you choose to include so we can respond. Please do not email documents containing sensitive personal information.</p>

      <h2>4. Advertising and cookies</h2>
      {ADSENSE_ENABLED ? (
        <p>Advertising features are enabled on this site. Google and its advertising partners may process information such as cookie identifiers, device/browser information, IP address and page activity to deliver, measure and protect advertising. Where consent or an opt-out choice is required by applicable law, the site's configured consent mechanism should be used before advertising technologies are loaded. You can also review Google's information at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">How Google uses information from sites or apps that use its services</a>.</p>
      ) : (
        <p>As of the date above, third-party advertising code is disabled on this website. If advertising is introduced later, this policy and the site's consent and privacy controls will be updated before advertising is enabled.</p>
      )}

      <h2>5. Service providers and international processing</h2>
      <p>We use hosting infrastructure to deliver the website and process files when you choose server processing. Providers may process technical information in locations outside your country. Their own privacy notices and contractual terms describe their processing and safeguards.</p>

      <h2>6. Your choices and privacy requests</h2>
      <p>You can choose browser-based processing where available and avoid uploading a file. You can contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with questions or requests relating to personal information. We may need enough information to understand and verify a request. Rights and response periods depend on the privacy laws that apply to your location.</p>

      <h2>7. Security</h2>
      <p>The website uses HTTPS and applies file-size and request-frequency limits to upload endpoints. No internet service can guarantee perfect security. Keep your original files and check processed results before relying on them.</p>

      <h2>8. Children</h2>
      <p>EasyPDF is a general-purpose file utility and is not designed to collect personal information from children. If you believe a child has sent us personal information, contact us using the email above.</p>

      <h2>9. Changes</h2>
      <p>We may update this policy when the service or applicable requirements change. The date at the top indicates the latest revision.</p>

      <h2>10. Contact</h2>
      <p>{OPERATOR_NAME}, {OPERATOR_ADDRESS}. Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </>
  );
}

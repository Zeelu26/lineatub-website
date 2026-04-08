import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Line-A-Tub",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-20 section">
      <div className="container-md prose prose-sm max-w-none">
        <h1 className="font-display text-3xl font-bold text-brand-black mb-6">Privacy Policy</h1>
        <p className="text-brand-muted">Last updated: {new Date().getFullYear()}</p>
        <p className="text-brand-muted mt-4">
          Line-A-Tub (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy. This policy explains how
          we collect, use, and protect your information when you use our website or submit a quote request.
        </p>
        <h2 className="font-display text-xl font-bold mt-8 mb-3">Information We Collect</h2>
        <p className="text-brand-muted">
          When you submit a quote request, we collect your name, phone number, email address, and project
          details. This information is used solely to respond to your inquiry and provide our services.
        </p>
        <h2 className="font-display text-xl font-bold mt-8 mb-3">How We Use Your Information</h2>
        <p className="text-brand-muted">
          We use your contact information only to respond to your quote request and follow up about our services.
          We do not sell, rent, or share your personal information with third parties.
        </p>
        <h2 className="font-display text-xl font-bold mt-8 mb-3">Contact</h2>
        <p className="text-brand-muted">
          Questions? Email us at{" "}
          <a href="mailto:info@lineatub.com" className="text-brand-gold hover:underline">
            info@lineatub.com
          </a>
        </p>
      </div>
    </div>
  );
}

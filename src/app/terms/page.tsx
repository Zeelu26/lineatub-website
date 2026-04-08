import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Line-A-Tub",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-20 section">
      <div className="container-md prose prose-sm max-w-none">
        <h1 className="font-display text-3xl font-bold text-brand-black mb-6">Terms of Service</h1>
        <p className="text-brand-muted">Last updated: {new Date().getFullYear()}</p>
        <p className="text-brand-muted mt-4">
          By using this website and our services, you agree to the following terms.
        </p>
        <h2 className="font-display text-xl font-bold mt-8 mb-3">Services</h2>
        <p className="text-brand-muted">
          Line-A-Tub provides bathtub refinishing, reglazing, tile restoration, and handyman services in
          Livingston, NJ and surrounding areas. All work is subject to a written estimate and agreement
          prior to commencement.
        </p>
        <h2 className="font-display text-xl font-bold mt-8 mb-3">Guarantee</h2>
        <p className="text-brand-muted">
          We stand behind our workmanship. Our refinishing work is guaranteed for 10 years under normal
          use and proper maintenance as instructed. The guarantee does not cover damage from misuse,
          harsh chemicals, or impact damage.
        </p>
        <h2 className="font-display text-xl font-bold mt-8 mb-3">Contact</h2>
        <p className="text-brand-muted">
          Questions? Email{" "}
          <a href="mailto:info@lineatub.com" className="text-brand-gold hover:underline">
            info@lineatub.com
          </a>
        </p>
      </div>
    </div>
  );
}
